const http = require("node:http");
const path = require("node:path");
const fs = require("node:fs/promises");

const express = require("express");
const cors = require("cors");
const compression = require("compression");

const { TUS_ENDPOINT, DEFAULT_PORT } = require("@sharei/shared-logic");
const { generatePin, getStorageDir } = require("./config");
const { generateSecret } = require("./config");
const { pickBestLanIp } = require("./utils");
const { createTusServer } = require("./tus");
const { startDiscovery } = require("./discovery");
const { addRoutes } = require("./routes");
const { startPairing } = require("./pairing"); // Prepare for pairing

async function ensureDir(p) {
  await fs.mkdir(p, { recursive: true });
}

async function startServer({ projectRoot, port = DEFAULT_PORT, pin = null } = {}) {
  const app = express();
  app.disable("x-powered-by");
  app.use(compression()); // Speed up transfers by compressing responses.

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
  const tusPath = TUS_ENDPOINT;
  const tusServer = createTusServer({ tusPath, storageDir, pin: sharePin });

  // Pass through tus requests to @tus/server
  app.use(tusPath, (req, res) => tusServer.handle(req, res));

  // Resolution for the renderer (now in packages/ui-assets)
  const rendererDir = path.resolve(projectRoot, "../../packages/ui-assets/renderer");
  // Start mDNS advertisement
  startDiscovery({ port, hostname: hostIp });

  // Add pairing routes (POST /api/pair-request, etc.)
  const { pairMiddleware } = startPairing(app, sharePin);

  addRoutes(app, { projectRoot: rendererDir, storageDir, pin: sharePin, baseUrl, downloadSecret, pairMiddleware });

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

