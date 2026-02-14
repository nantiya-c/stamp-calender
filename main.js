const { app, BrowserWindow } = require("electron");
const path = require("path");

function createWindow() {
  const win = new BrowserWindow({
    width: 250,
    height: 300,
    frame: false,
    transparent: true,
    resizable: false,
  });

  win.loadFile("index.html");
}

app.whenReady().then(createWindow);
