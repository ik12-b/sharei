const path = require("node:path");
const { Server } = require("@tus/server");
const { FileStore } = require("@tus/file-store");

function createTusServer({ tusPath, storageDir, pin }) {
  const datastore = new FileStore({ directory: storageDir });

  const server = new Server({
    path: tusPath,
    datastore,
    async onIncomingRequest(req) {
      if (req.method === "OPTIONS") return;
      // Enforce the same PIN for all other tus requests (POST/PATCH/HEAD).
      const got = req.headers["x-share-pin"];
      if (!got) throw { status_code: 401, body: "PIN_REQUIRED" };
      if (got !== pin) throw { status_code: 403, body: "PIN_INVALID" };
    },
    async onUploadFinish(req, res, upload) {
      // We don't rename/move files here; we rely on the .info file for metadata.
      // Returning nothing keeps default tus behavior (204).
      return {};
    },
  });

  // Expose paths so Express can locate the datastore directory.
  server.__storageDir = storageDir;
  server.__tusPath = tusPath;
  return server;
}

function getInfoPath(storageDir, id) {
  return path.join(storageDir, `${id}.info`);
}

module.exports = {
  createTusServer,
  getInfoPath,
};

