const fs = require("node:fs");
const fsp = require("node:fs/promises");
const path = require("node:path");
const os = require("node:os");

const archiver = require("archiver");
const tus = require("tus-js-client");

function safeFileName(name) {
  return String(name).replace(/[\\\/:*?"<>|]+/g, "_");
}

async function zipFolderToTemp(folderPath) {
  const base = path.basename(folderPath);
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  const zipName = `${safeFileName(base)}-${stamp}.zip`;
  const zipPath = path.join(os.tmpdir(), zipName);

  await new Promise((resolve, reject) => {
    const output = fs.createWriteStream(zipPath);
    const archive = archiver("zip", { zlib: { level: 6 } });
    output.on("close", resolve);
    output.on("error", reject);
    archive.on("error", reject);
    archive.pipe(output);
    archive.directory(folderPath, false);
    archive.finalize();
  });

  const stat = await fsp.stat(zipPath);
  return { zipPath, zipName, size: stat.size };
}

async function uploadFileViaTus({ filePath, fileName, fileType, size, endpoint, pin, onProgress }) {
  const streamFactory = () => fs.createReadStream(filePath);

  return new Promise((resolve, reject) => {
    const upload = new tus.Upload(streamFactory(), {
      endpoint,
      uploadSize: size,
      chunkSize: 32 * 1024 * 1024,
      retryDelays: [0, 1000, 3000, 5000, 10000],
      headers: { "x-share-pin": pin },
      metadata: {
        filename: fileName,
        filetype: fileType || "application/octet-stream",
      },
      onError: reject,
      onProgress: (bytesUploaded, bytesTotal) => {
        if (onProgress) onProgress({ bytesUploaded, bytesTotal });
      },
      onSuccess: () => resolve(upload.url),
    });
    upload.start();
  });
}

module.exports = {
  zipFolderToTemp,
  uploadFileViaTus,
};

