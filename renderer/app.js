import Uppy from "@uppy/core";
import Tus from "@uppy/tus";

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

async function fetchInfo() {
  const r = await fetch("/api/info");
  if (!r.ok) throw new Error("Failed /api/info");
  return r.json();
}

async function fetchFiles(pin) {
  const r = await fetch("/api/files", { headers: { "x-share-pin": pin } });
  if (!r.ok) throw new Error("Failed /api/files");
  return r.json();
}

function setStatus(txt) {
  $("status").textContent = txt;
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
        const r = await fetch("/api/download-token", {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-share-pin": pin },
          body: JSON.stringify({ id: f.id }),
        });
        if (!r.ok) throw new Error("Failed to get token");
        const { token } = await r.json();
        const url = `/download/${encodeURIComponent(f.id)}?token=${encodeURIComponent(token)}`;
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
  const info = await fetchInfo();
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
  $("qr").src = "/api/qr";

  const saved = getSavedPin();
  $("pinInput").value = saved;
  $("savePin").onclick = () => {
    setSavedPin($("pinInput").value.trim());
    alert("PIN saved");
  };

  const uppy = new Uppy({
    restrictions: { maxNumberOfFiles: null },
    autoProceed: true,
  });

  const chunkSize = 32 * 1024 * 1024; // 32MB chunks: balance speed vs memory.
  uppy.use(Tus, {
    endpoint: info.tusEndpoint,
    chunkSize,
    retryDelays: [0, 1000, 3000, 5000, 10000],
    headers: () => ({ "x-share-pin": $("pinInput").value.trim() }),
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
    // Use hidden input to open file picker on mobile.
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

main().catch((err) => {
  console.error(err);
  setStatus(`Error: ${String(err)}`);
});

