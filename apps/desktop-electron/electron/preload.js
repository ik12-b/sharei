const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("desktopApi", {
  getPin: async () => ipcRenderer.invoke("desktop:getPin"),
  uploadFolderZip: async () => ipcRenderer.invoke("desktop:uploadFolderZip"),
});

