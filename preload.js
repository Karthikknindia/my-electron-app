// This runs in a special, isolated context.
// You can expose limited, safe APIs to the renderer here.
const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('myAPI', {
  // example: getAppVersion: () => app.getVersion()  <-- need ipcMain/ipcRenderer setup
});
