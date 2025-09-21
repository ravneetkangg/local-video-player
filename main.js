const { app, BrowserWindow, dialog } = require('electron');
const path = require('path');

let mainWindow;
let fileToOpen = null;

// Handle file passed via Open With
app.on('open-file', (event, filePath) => {
    event.preventDefault();
    fileToOpen = filePath;
    if (mainWindow) {
        mainWindow.webContents.send('video-file', filePath);
    }
});

function createWindow() {
    mainWindow = new BrowserWindow({
        width: 1000,
        height: 700,
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false
        }
    });

    mainWindow.loadFile('index.html');

    mainWindow.webContents.once('did-finish-load', () => {
        if (fileToOpen) {
            mainWindow.webContents.send('video-file', fileToOpen);
        }
    });
}

app.whenReady().then(createWindow);