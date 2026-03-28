import Uppy from "@uppy/core";
import Tus from "@uppy/tus";

// Import Capacitor plugins if available
let Zeroconf;
try {
  Zeroconf = window.Capacitor?.Plugins?.Zeroconf;
} catch (e) {
  console.warn("Zeroconf plugin not available");
}

function $(id) {
  return document.getElementById(id);
}

function formatBytes(n) {
  if (n == null) return "—";
  const units = ["B", "KB", "MB", "GB", "TB"];
  let i = 0;
  let x = Number(n);
  while (x >= 1024 && i < units.length - 1) {
    x /= 1024;
    i++;
  }
  return `${x.toFixed(i === 0 ? 0 : 2)} ${units[i]}`;
}

function getSavedPin() {
  return localStorage.getItem("share_pin") || "";
}

function setSavedPin(pin) {
  localStorage.setItem("share_pin", pin);
}

function getClientId() {
  let id = localStorage.getItem("client_id");
  if (!id) {
    id = "client-" + Math.random().toString(36).substring(2, 15);
    localStorage.setItem("client_id", id);
  }
  return id;
}

function getBaseUrl() {
  const saved = localStorage.getItem("server_url");
  if (saved) return saved;
  return window.location.origin;
}

function setServerUrl(url) {
  if (url) {
    localStorage.setItem("server_url", url.replace(/\/$/, ""));
  } else {
    localStorage.removeItem("server_url");
  }
}

async function fetchInfo() {
  const baseUrl = getBaseUrl();
  const r = await fetch(`${baseUrl}/api/info`);
  if (!r.ok) throw new Error("Failed /api/info");
  return r.json();
}

async function fetchFiles(pin) {
  const baseUrl = getBaseUrl();
  const r = await fetch(`${baseUrl}/api/files`, { headers: { "x-share-pin": pin } });
  if (!r.ok) throw new Error("Failed /api/files");
  return r.json();
}

function setStatus(txt) {
  $("status").textContent = txt;
}

function renderNearbyDevices(devices, onConnect) {
  const root = $("nearbyList");
  root.innerHTML = "";
  if (devices.length === 0) {
    root.innerHTML = '<div class="muted">No devices found.</div>';
    return;
  }
  for (const d of devices) {
    const el = document.createElement("div");
    el.className = "item";
    const left = document.createElement("div");
    left.style.minWidth = "0";
    const name = document.createElement("div");
    name.className = "name";
    name.textContent = d.name;
    const meta = document.createElement("div");
    meta.className = "meta";
    meta.textContent = `${d.ipv4Addresses[0]}:${d.port}`;
    left.appendChild(name);
    left.appendChild(meta);

    const btn = document.createElement("button");
    btn.textContent = "Connect & Pair";
    btn.onclick = () => onConnect(d);

    el.appendChild(left);
    el.appendChild(btn);
    root.appendChild(el);
  }
}

function renderFiles(files, pin) {
  const root = $("files");
  root.innerHTML = "";
  for (const f of files) {
    const el = document.createElement("div");
    el.className = "item";
    const left = document.createElement("div");
    left.style.minWidth = "0";
    const name = document.createElement("div");
    name.className = "name";
    name.textContent = f.name || f.id;
    const meta = document.createElement("div");
    meta.className = "meta";
    meta.textContent = `${formatBytes(f.size)}${f.isDone ? "" : " (uploading…)"} · id=${f.id}`;
    left.appendChild(name);
    left.appendChild(meta);

    const btn = document.createElement("button");
    btn.textContent = "Download";
    btn.disabled = !f.isDone;
    btn.onclick = async () => {
      try {
        const baseUrl = getBaseUrl();
        const r = await fetch(`${baseUrl}/api/download-token`, {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-share-pin": pin },
          body: JSON.stringify({ id: f.id }),
        });
        if (!r.ok) throw new Error("Failed to get token");
        const { token } = await r.json();
        const url = `${baseUrl}/download/${encodeURIComponent(f.id)}?token=${encodeURIComponent(token)}`;
        window.open(url, "_blank");
      } catch (e) {
        alert(`Gagal membuat link download: ${String(e)}`);
      }
    };

    el.appendChild(left);
    el.appendChild(btn);
    root.appendChild(el);
  }
}

function renderUploadRow(name, prog) {
  const root = $("uploadList");
  const el = document.createElement("div");
  el.className = "item";
  const left = document.createElement("div");
  left.style.minWidth = "0";
  const nm = document.createElement("div");
  nm.className = "name";
  nm.textContent = name;
  const meta = document.createElement("div");
  meta.className = "meta";
  meta.textContent = prog;
  left.appendChild(nm);
  left.appendChild(meta);
  el.appendChild(left);
  root.prepend(el);
  return meta;
}

async function main() {
  const clientId = getClientId();
  console.log("Client ID:", clientId);

  let info;
  try {
    info = await fetchInfo();
  } catch (e) {
    console.warn("Could not fetch info, might be on mobile scanning:", e);
  }

  if (info) {
    $("baseUrl").textContent = info.baseUrl;
    if (window.desktopApi?.getPin) {
      const p = await window.desktopApi.getPin();
      $("pin").textContent = p;
      $("pinNote").textContent = "PIN ini dibutuhkan untuk upload/download.";
      $("pickFolder").style.display = "inline-block";
    } else {
      $("pin").textContent = "—";
      $("pinNote").textContent = "Buka di desktop app untuk melihat PIN.";
    }
    const baseUrl = getBaseUrl();
    $("qr").src = `${baseUrl}/api/qr`;
  }

  // Handle Zeroconf Discovery
  if (Zeroconf) {
    $("nearbyDevices").style.display = "block";
    const foundDevices = new Map();

    Zeroconf.addListener("update", (result) => {
      const { action, service } = result;
      if (service.type === "_fileshare._tcp.local") {
        if (action === "added" || action === "resolved") {
          foundDevices.set(service.name, service);
        } else if (action === "removed") {
          foundDevices.delete(service.name);
        }
        renderNearbyDevices(Array.from(foundDevices.values()), async (device) => {
          const ip = device.ipv4Addresses[0];
          const url = `http://${ip}:${device.port}`;
          const pin = prompt(`Enter PIN for ${device.name}:`);
          if (!pin) return;

          try {
            setStatus(`Pairing with ${device.name}...`);
            const r = await fetch(`${url}/api/pair-request`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ clientId, deviceName: "Mobile Device", pin }),
            });
            if (!r.ok) throw new Error("Pairing failed");
            
            setServerUrl(url);
            setSavedPin(pin);
            window.location.reload();
          } catch (e) {
            alert(`Failed to pair: ${e.message}`);
            setStatus("Ready");
          }
        });
      }
    });

    Zeroconf.watch({
      type: "_fileshare._tcp.local",
      domain: "local.",
    });
  }

  // Server URL settings for mobile/offline.
  $("serverUrlInput").value = localStorage.getItem("server_url") || "";
  $("saveServerUrl").onclick = () => {
    const val = $("serverUrlInput").value.trim();
    setServerUrl(val);
    window.location.reload();
  };
  // If not on local origin and no desktop api, show settings.
  if (!window.desktopApi && !info) {
     $("mobileSettings").style.display = "block";
  }

  const saved = getSavedPin();
  $("pinInput").value = saved;
  $("savePin").onclick = () => {
    setSavedPin($("pinInput").value.trim());
    alert("PIN saved");
  };

  if (info) {
    const uppy = new Uppy({
      restrictions: { maxNumberOfFiles: null },
      autoProceed: true,
    });

    const chunkSize = 32 * 1024 * 1024;
    uppy.use(Tus, {
      endpoint: info.tusEndpoint,
      chunkSize,
      retryDelays: [0, 1000, 3000, 5000, 10000],
      headers: () => ({ 
        "x-share-pin": $("pinInput").value.trim(),
        "x-client-id": clientId
      }),
      allowedMetaFields: true,
    });

    const uploads = new Map();

    uppy.on("upload-progress", (file, progress) => {
      const metaEl = uploads.get(file.id);
      if (!metaEl) return;
      const pct = progress.bytesTotal ? (progress.bytesUploaded / progress.bytesTotal) * 100 : 0;
      metaEl.textContent = `${pct.toFixed(1)}% · ${formatBytes(progress.bytesUploaded)} / ${formatBytes(progress.bytesTotal)}`;
    });
    uppy.on("upload-success", (file) => {
      const metaEl = uploads.get(file.id);
      if (metaEl) metaEl.textContent = "Uploaded";
    });
    uppy.on("upload-error", (file, err) => {
      const metaEl = uploads.get(file.id);
      if (metaEl) metaEl.textContent = `Error: ${String(err)}`;
    });

    $("pickFiles").onclick = async () => {
      const input = document.createElement("input");
      input.type = "file";
      input.multiple = true;
      input.onchange = async () => {
        const files = Array.from(input.files || []);
        for (const f of files) {
          const uppyId = uppy.addFile({
            name: f.name,
            type: f.type,
            data: f,
            meta: {
              filename: f.name,
              filetype: f.type,
            },
          });
          const metaEl = renderUploadRow(f.name, "Queued…");
          uploads.set(uppyId, metaEl);
        }
      };
      input.click();
    };

    $("pickFolder").onclick = async () => {
      const pin = $("pinInput").value.trim();
      if (!pin) return alert("Masukkan PIN dulu");
      if (!window.desktopApi?.uploadFolderZip) return alert("Fitur folder hanya tersedia di desktop app");
      try {
        const r = await window.desktopApi.uploadFolderZip();
        if (!r) return;
        alert(`Folder di-zip dan diupload: ${r.zipName}`);
      } catch (e) {
        alert(`Gagal upload folder: ${String(e)}`);
      }
    };

    $("refresh").onclick = async () => {
      const pin = $("pinInput").value.trim();
      if (!pin) return alert("Masukkan PIN dulu");
      try {
        const { files } = await fetchFiles(pin);
        renderFiles(files, pin);
      } catch (e) {
        alert(`Gagal refresh: ${String(e)}`);
      }
    };

    setStatus("Ready");
  }
}

main().catch((err) => {
  console.error(err);
  setStatus(`Error: ${String(err)}`);
});

