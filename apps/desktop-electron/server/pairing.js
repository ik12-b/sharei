const { ipcMain } = require("electron");

function startPairing(app, correctPin) {
  const trustedClients = new Set(); // In-memory for now, could be persisted.

  const pairMiddleware = (req, res, next) => {
    const clientId = req.headers["x-client-id"];
    if (trustedClients.has(clientId)) {
      return next();
    }
    res.status(401).json({ error: "NOT_PAIRED" });
  };

  const express = require("express");
  app.use(express.json());

  app.post("/api/pair-request", async (req, res) => {
    const { clientId, deviceName, pin } = req.body;

    if (!clientId || !deviceName || !pin) {
      return res.status(400).json({ error: "MISSING_FIELDS" });
    }

    if (pin !== correctPin) {
      return res.status(403).json({ error: "PIN_INVALID" });
    }

    // Emit event to Electron main process to show a confirmation dialog.
    // In a real app, we would use IPC to ask the user.
    // For this prototype, we'll auto-accept if the PIN is correct.
    console.log(`[Pairing] New request from ${deviceName} (${clientId})`);
    
    trustedClients.add(clientId);
    res.json({ ok: true });
  });

  return { pairMiddleware };
}

module.exports = { startPairing };
