const crypto = require("node:crypto");
const path = require("node:path");

function generatePin() {
  // 6 digits, easy to type on mobile.
  const n = crypto.randomInt(0, 1_000_000);
  return String(n).padStart(6, "0");
}

function generateSecret() {
  return crypto.randomBytes(32).toString("hex");
}

function getStorageDir(projectRoot) {
  return path.join(projectRoot, "data", "storage");
}

module.exports = {
  generatePin,
  generateSecret,
  getStorageDir,
};

