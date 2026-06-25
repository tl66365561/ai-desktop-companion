const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

// 窗口管理器
class WindowManager {
  constructor() {
    this.windows = {
      login: null,      // 登录窗口
      main: null,       // 主窗口（角色列表）
      desktopPet: null, // 桌面宠物窗口
      assistant: null   // AI助手窗口
    };
  }

  // 创建登录窗口
  createLoginWindow() {
    if (this.windows.login) {
      this.windows.login.focus();
      return;
    }

    this.windows.login = new BrowserWindow({
      width: 400,
      height: 500,
      resizable: false,
      frame: true,
      webPreferences: {
        nodeIntegration: true,
        contextIsolation: false
      }
    });

    this.windows.login.loadFile('src/renderer/login/index.html');

    this.windows.login.on('closed', () => {
      this.windows.login = null;
    });
  }

  // 创建主窗口（角色管理）
  createMainWindow() {
    if (this.windows.main) {
      this.windows.main.focus();
      return;
    }

    this.windows.main = new BrowserWindow({
      width: 1000,
      height: 700,
      minWidth: 800,
      minHeight: 600,
      frame: true,
      webPreferences: {
        nodeIntegration: true,
        contextIsolation: false
      }
    });

    this.windows.main.loadFile('src/renderer/main/index.html');

    this.windows.main.on('closed', () => {
      this.windows.main = null;
    });
  }

  // 创建桌面宠物窗口（透明、无边框、置顶）
  createDesktopPetWindow(characterData) {
    if (this.windows.desktopPet) {
      this.windows.desktopPet.focus();
      return;
    }

    this.windows.desktopPet = new BrowserWindow({
      width: 200,
      height: 200,
      transparent: true,        // 透明背景
      frame: false,             // 无边框
      alwaysOnTop: true,        // 置顶
      hasShadow: false,         // 无阴影
      resizable: false,
      skipTaskbar: true,        // 不显示在任务栏
      webPreferences: {
        nodeIntegration: true,
        contextIsolation: false
      }
    });

    this.windows.desktopPet.loadFile('src/renderer/desktop-pet/index.html');

    // 设置窗口可拖动
    this.windows.desktopPet.setIgnoreMouseEvents(false);

    this.windows.desktopPet.on('closed', () => {
      this.windows.desktopPet = null;
    });
  }

  // 创建AI助手窗口
  createAssistantWindow() {
    if (this.windows.assistant) {
      this.windows.assistant.focus();
      return;
    }

    this.windows.assistant = new BrowserWindow({
      width: 900,
      height: 700,
      minWidth: 700,
      minHeight: 500,
      frame: true,
      webPreferences: {
        nodeIntegration: true,
        contextIsolation: false
      }
    });

    this.windows.assistant.loadFile('src/renderer/assistant/index.html');

    this.windows.assistant.on('closed', () => {
      this.windows.assistant = null;
    });
  }

  // 关闭指定窗口
  closeWindow(windowName) {
    if (this.windows[windowName]) {
      this.windows[windowName].close();
      this.windows[windowName] = null;
    }
  }
}

// 实例化窗口管理器
const windowManager = new WindowManager();

// 应用准备就绪
app.whenReady().then(() => {
  // 启动时显示登录窗口
  windowManager.createLoginWindow();

  app.on('activate', () => {
    // macOS上点击dock图标时重新创建窗口
    if (BrowserWindow.getAllWindows().length === 0) {
      windowManager.createLoginWindow();
    }
  });
});

// 所有窗口关闭时退出（macOS除外）
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// ============ IPC 通信事件 ============

// 登录成功，打开主窗口
ipcMain.on('login-success', (event, userData) => {
  console.log('登录成功:', userData);
  windowManager.closeWindow('login');
  windowManager.createMainWindow();
});

// 启动桌面宠物
ipcMain.on('launch-desktop-pet', (event, characterData) => {
  console.log('启动桌面宠物:', characterData);
  windowManager.createDesktopPetWindow(characterData);
});

// 打开AI助手窗口（从桌面宠物双击）
ipcMain.on('open-assistant', (event) => {
  console.log('打开AI助手窗口');
  windowManager.createAssistantWindow();
});

// 关闭窗口
ipcMain.on('close-window', (event, windowName) => {
  windowManager.closeWindow(windowName);
});

// 退出登录
ipcMain.on('logout', (event) => {
  windowManager.closeWindow('main');
  windowManager.closeWindow('desktopPet');
  windowManager.closeWindow('assistant');
  windowManager.createLoginWindow();
});
