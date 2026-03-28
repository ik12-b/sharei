const path = require("node:path");

const { app, BrowserWindow, ipcMain, dialog } = require("electron");

const { startServer } = require("../server");
const { zipFolderToTemp, uploadFileViaTus } = require("./zip-upload");

let mainWindow = null;
let serverInfo = null;

async function createWindow() {
  mainWindow = new BrowserWindow({
    width: 900,
    height: 700,
    webPreferences: {
      // We keep it simple: renderer is a static page calling the local HTTP server.
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, "preload.js"),
    },
  });

  // Load the same URL that the phone will open.
  await mainWindow.loadURL(serverInfo.baseUrl);
}

app.whenReady().then(async () => {
  const projectRoot = path.resolve(__dirname, "..");
  serverInfo = await startServer({ projectRoot, port: 4545 });

  ipcMain.handle("desktop:getPin", async () => serverInfo.pin);
  ipcMain.handle("desktop:uploadFolderZip", async () => {
    const r = await dialog.showOpenDialog(mainWindow, {
      properties: ["openDirectory"],
      title: "Pick a folder to zip",
    });
    if (r.canceled || !r.filePaths || r.filePaths.length === 0) return null;
    const folderPath = r.filePaths[0];

    const { zipPath, zipName, size } = await zipFolderToTemp(folderPath);
    const endpoint = `${serverInfo.baseUrl}/tus/files/`;
    const url = await uploadFileViaTus({
      filePath: zipPath,
      fileName: zipName,
      fileType: "application/zip",
      size,
      endpoint,
      pin: serverInfo.pin,
    });
    return { ok: true, zipName, url };
  });

  await createWindow();

  app.on("activate", async () => {
    if (BrowserWindow.getAllWindows().length === 0) await createWindow();
  });
});

app.on("window-all-closed", () => {
  // On Windows/Linux, quit when all windows are closed.
  if (process.platform !== "darwin") app.quit();
});

