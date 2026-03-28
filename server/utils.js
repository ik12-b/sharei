const os = require("node:os");
const crypto = require("node:crypto");

function getLanIpv4Candidates() {
  const ifaces = os.networkInterfaces();
  const candidates = [];
  for (const [name, addrs] of Object.entries(ifaces)) {
    for (const a of addrs || []) {
      if (a.family !== "IPv4") continue;
      if (a.internal) continue;
      candidates.push({ name, address: a.address });
    }
  }
  return candidates;
}

function pickBestLanIp() {
  const candidates = getLanIpv4Candidates();
  // Prefer common private ranges.
  const preferred =
    candidates.find((c) => c.address.startsWith("192.168.")) ||
    candidates.find((c) => c.address.startsWith("10.")) ||
    candidates.find((c) => c.address.startsWith("172.16.")) ||
    candidates[0];
  return preferred ? preferred.address : "127.0.0.1";
}

function requirePin(pin) {
  return function pinMiddleware(req, res, next) {
    const got = req.header("x-share-pin");
    if (!pin) return res.status(500).json({ error: "PIN_NOT_SET" });
    if (!got) return res.status(401).json({ error: "PIN_REQUIRED" });
    if (got !== pin) return res.status(403).json({ error: "PIN_INVALID" });
    return next();
  };
}

module.exports = {
  getLanIpv4Candidates,
  pickBestLanIp,
  requirePin,
  signDownloadToken,
  verifyDownloadToken,
};

function signDownloadToken({ secret, fileId, ttlMs }) {
  const exp = Date.now() + ttlMs;
  const payload = `${fileId}.${exp}`;
  const sig = crypto.createHmac("sha256", secret).update(payload).digest("hex");
  return `${payload}.${sig}`;
}

function verifyDownloadToken({ secret, token, fileId }) {
  if (!token) return { ok: false, reason: "MISSING" };
  const parts = String(token).split(".");
  if (parts.length !== 3) return { ok: false, reason: "FORMAT" };
  const [tokFileId, expStr, sig] = parts;
  if (tokFileId !== fileId) return { ok: false, reason: "FILE_MISMATCH" };
  const exp = Number(expStr);
  if (!Number.isFinite(exp)) return { ok: false, reason: "EXP_FORMAT" };
  if (Date.now() > exp) return { ok: false, reason: "EXPIRED" };
  const payload = `${tokFileId}.${expStr}`;
  const expected = crypto.createHmac("sha256", secret).update(payload).digest("hex");
  try {
    const a = Buffer.from(expected, "hex");
    const b = Buffer.from(String(sig), "hex");
    if (a.length !== b.length) return { ok: false, reason: "SIG_LEN" };
    if (!crypto.timingSafeEqual(a, b)) return { ok: false, reason: "SIG" };
  } catch {
    return { ok: false, reason: "SIG_PARSE" };
  }
  return { ok: true };
}
