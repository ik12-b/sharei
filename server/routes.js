const fs = require("node:fs/promises");
const fssync = require("node:fs");
const path = require("node:path");
const QRCode = require("qrcode");
const { requirePin, signDownloadToken, verifyDownloadToken } = require("./utils");

async function ensureDir(p) {
  await fs.mkdir(p, { recursive: true });
}

async function listUploadsFromFileStore(storageDir) {
  // FileStore stores:
  // - binary file: <id>
  // - metadata JSON: <id>.info
  const entries = await fs.readdir(storageDir);
  const infoFiles = entries.filter((n) => n.endsWith(".info"));

  const out = [];
  for (const infoName of infoFiles) {
    const id = infoName.slice(0, -".info".length);
    const infoPath = path.join(storageDir, infoName);
    try {
      const raw = await fs.readFile(infoPath, "utf8");
      const json = JSON.parse(raw);
      // Uppy/TUS uses MetaData keys like filename/filetype.
      const meta = json.MetaData || json.metadata || {};
      const name = meta.filename || meta.name || id;
      const size = json.Size ?? json.size ?? null;
      const offset = json.Offset ?? json.offset ?? null;
      const isDone = size != null && offset != null ? Number(offset) >= Number(size) : true;
      out.push({
        id,
        name,
        size,
        offset,
        isDone,
        uploadedAt: json.CreatedAt || null,
      });
    } catch {
      // ignore broken entries
    }
  }

  // Sort newest-ish first if we can (fallback by name).
  out.sort((a, b) => (b.uploadedAt || "").localeCompare(a.uploadedAt || "") || b.id.localeCompare(a.id));
  return out;
}

function addRoutes(app, { projectRoot, storageDir, pin, baseUrl, downloadSecret }) {
  // Static UI (no PIN required just to load; API endpoints require PIN).
  app.get("/", async (req, res) => {
    res.sendFile(path.join(projectRoot, "renderer", "index.html"));
  });
  app.get("/bundle.js", async (req, res) => {
    res.sendFile(path.join(projectRoot, "renderer", "bundle.js"));
  });
  app.get("/bundle.js.map", async (req, res) => {
    res.sendFile(path.join(projectRoot, "renderer", "bundle.js.map"));
  });
  app.get("/style.css", async (req, res) => {
    res.sendFile(path.join(projectRoot, "renderer", "style.css"));
  });

  // Provide runtime info (PIN + tus endpoint + baseUrl) for desktop UI only.
  app.get("/api/info", async (req, res) => {
    res.json({
      baseUrl,
      tusEndpoint: `${baseUrl}/tus/files`,
      pinRequiredHeader: "x-share-pin",
    });
  });

  app.get("/api/qr", async (req, res) => {
    const png = await QRCode.toBuffer(baseUrl, { type: "png", margin: 1, scale: 6 });
    res.setHeader("Content-Type", "image/png");
    res.send(png);
  });

  // Authenticated API
  app.get("/api/files", requirePin(pin), async (req, res) => {
    await ensureDir(storageDir);
    const files = await listUploadsFromFileStore(storageDir);
    res.json({ files });
  });

  // Create short-lived token so browsers can download without custom headers.
  app.post("/api/download-token", requirePin(pin), expressJsonOnce(), async (req, res) => {
    const { id } = req.body || {};
    if (!id) return res.status(400).json({ error: "MISSING_ID" });
    const token = signDownloadToken({ secret: downloadSecret, fileId: id, ttlMs: 10 * 60 * 1000 });
    res.json({ token });
  });

  // Stream file; supports Range.
  app.get("/download/:id", async (req, res) => {
    const id = req.params.id;
    const filePath = path.join(storageDir, id);

    if (!fssync.existsSync(filePath)) {
      return res.status(404).json({ error: "NOT_FOUND" });
    }

    // Auth: allow either PIN header OR token query.
    const pinHeader = req.header("x-share-pin");
    const token = req.query.token;
    if (pinHeader) {
      if (pinHeader !== pin) return res.status(403).json({ error: "PIN_INVALID" });
    } else {
      const v = verifyDownloadToken({ secret: downloadSecret, token, fileId: id });
      if (!v.ok) return res.status(401).json({ error: "TOKEN_INVALID", reason: v.reason });
    }

    const stat = await fs.stat(filePath);
    const total = stat.size;
    const range = req.headers.range;

    res.setHeader("Accept-Ranges", "bytes");

    if (!range) {
      res.setHeader("Content-Length", total);
      // Try to hint filename from .info, fallback to id.
      let downloadName = `${id}.bin`;
      try {
        const infoPath = path.join(storageDir, `${id}.info`);
        const raw = await fs.readFile(infoPath, "utf8");
        const json = JSON.parse(raw);
        const meta = json.MetaData || {};
        if (meta.filename) downloadName = meta.filename;
      } catch {}
      res.setHeader("Content-Disposition", `attachment; filename="${downloadName.replace(/\"/g, "")}"`);
      return fssync.createReadStream(filePath).pipe(res);
    }

    const m = /^bytes=(\d+)-(\d+)?$/.exec(range);
    if (!m) return res.status(416).end();
    const start = Number(m[1]);
    const end = m[2] ? Number(m[2]) : total - 1;
    if (start >= total || end >= total || start > end) return res.status(416).end();

    res.status(206);
    res.setHeader("Content-Range", `bytes ${start}-${end}/${total}`);
    res.setHeader("Content-Length", end - start + 1);
    const stream = fssync.createReadStream(filePath, { start, end });
    return stream.pipe(res);
  });
}

module.exports = {
  addRoutes,
};

function expressJsonOnce() {
  // Avoid adding global body parser for performance on large uploads.
  const express = require("express");
  return express.json({ limit: "32kb" });
}

