const http = require("node:http");
const path = require("node:path");
const fs = require("node:fs/promises");

const express = require("express");
const cors = require("cors");

const { generatePin, getStorageDir } = require("./config");
const { generateSecret } = require("./config");
const { pickBestLanIp } = require("./utils");
const { createTusServer } = require("./tus");
const { addRoutes } = require("./routes");

async function ensureDir(p) {
  await fs.mkdir(p, { recursive: true });
}

async function startServer({ projectRoot, port = 4545, pin = null } = {}) {
  const app = express();
  app.disable("x-powered-by");

  // Allow browser on mobile to call API.
  app.use(
    cors({
      origin: true,
      methods: ["GET", "POST", "PATCH", "HEAD", "OPTIONS"],
      allowedHeaders: ["Content-Type", "Upload-Metadata", "Tus-Resumable", "Upload-Offset", "Upload-Length", "x-share-pin"],
      exposedHeaders: ["Location", "Upload-Offset", "Tus-Resumable", "Upload-Length", "Upload-Metadata", "Content-Range", "Accept-Ranges"],
    }),
  );

  const storageDir = getStorageDir(projectRoot);
  await ensureDir(storageDir);

  const sharePin = pin || generatePin();
  const downloadSecret = generateSecret();
  const hostIp = pickBestLanIp();
  const baseUrl = `http://${hostIp}:${port}`;

  // TUS server mounted on /tus/files
  const tusPath = "/tus/files";
  const tusServer = createTusServer({ tusPath, storageDir, pin: sharePin });

  // Pass through tus requests to @tus/server
  app.use(tusPath, (req, res) => tusServer.handle(req, res));

  addRoutes(app, { projectRoot, storageDir, pin: sharePin, baseUrl, downloadSecret });

  const server = http.createServer(app);

  await new Promise((resolve) => {
    server.listen(port, "0.0.0.0", resolve);
  });

  return {
    server,
    port,
    hostIp,
    baseUrl,
    pin: sharePin,
    storageDir,
  };
}

module.exports = {
  startServer,
};

