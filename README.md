# AI 桌面虚拟伙伴助手

<div align="center">

![Electron](https://img.shields.io/badge/Electron-22.0.0-blue)
![Node](https://img.shields.io/badge/Node-%3E%3D16.0.0-green)
![License](https://img.shields.io/badge/License-MIT-yellow)
![Platform](https://img.shields.io/badge/Platform-Windows%20%7C%20macOS%20%7C%20Linux-lightgrey)

基于 Electron 的桌面虚拟AI伙伴应用，提供角色管理、桌面宠物展示和智能对话功能。

[快速开始](#快速开始) • [功能特性](#功能特性) • [文档](INSTALL.md) • [贡献指南](CONTRIBUTING.md)

</div>

---

## 📖 文档导航

- **[README_QUICKSTART.md](README_QUICKSTART.md)** - 3步快速开始
- **[INSTALL.md](INSTALL.md)** - 详细安装指南和故障排除
- **[CONTRIBUTING.md](CONTRIBUTING.md)** - 开发者贡献指南

---

## 功能特性

### ✅ 已实现（基础框架）
- **登录系统**：用户登录界面，支持游客模式
- **角色管理**：查看、编辑、删除已有角色
- **桌面宠物**：透明无边框窗口，支持拖动和交互
- **AI助手界面**：完整的聊天界面，支持多标签页
- **多窗口管理**：主进程统一管理所有窗口

### 🚧 待实现
- AI生成角色形象（DALL-E/SDXL）
- 角色动作状态切换
- AI对话接入（GPT/Claude）
- 记忆系统（长期/短期记忆）
- 任务管理功能
- 主动关心提醒

## 项目结构

```
ai-desktop-companion/
├── src/
│   ├── main/
│   │   └── index.js          # 主进程，窗口管理
│   └── renderer/
│       ├── login/             # 登录窗口
│       │   ├── index.html
│       │   ├── style.css
│       │   └── script.js
│       ├── main/              # 主窗口（角色列表）
│       │   ├── index.html
│       │   ├── style.css
│       │   └── script.js
│       ├── desktop-pet/       # 桌面宠物窗口
│       │   ├── index.html
│       │   ├── style.css
│       │   └── script.js
│       └── assistant/         # AI助手窗口
│           ├── index.html
│           ├── style.css
│           └── script.js
├── package.json
└── README.md
```

## 环境要求

- **Node.js**: 16.x 或更高版本
- **npm**: 8.x 或更高版本
- **操作系统**: 
  - Windows 10/11
  - macOS 10.15+
  - Linux (Ubuntu 20.04+, Fedora, Debian等)
- **显示环境** (Linux): X11 或 Wayland

## 快速开始

### 1. 克隆项目
```bash
git clone <repository-url>
cd ai-desktop-companion
```

### 2. 安装依赖

#### Windows / macOS
```bash
npm install
```

#### Linux / 国内网络环境
Electron下载可能较慢，建议使用镜像：

```bash
# 使用淘宝镜像加速Electron下载
ELECTRON_MIRROR=https://npmmirror.com/mirrors/electron/ npm install
```

或者设置为永久配置：
```bash
# 方式1：设置npm配置
npm config set registry https://registry.npmmirror.com

# 方式2：使用.npmrc文件（推荐）
echo "ELECTRON_MIRROR=https://npmmirror.com/mirrors/electron/" > .npmrc
npm install
```

### 3. 启动应用

#### Windows
```bash
npm start
```

#### macOS
```bash
npm start
```

#### Linux
```bash
# 方式1：使用npm
npm start

# 方式2：使用启动脚本（自动处理环境变量）
chmod +x start.sh
./start.sh
```

---

## ⚠️ 常见问题

### 问题1: Electron下载失败或超时

**错误信息**:
```
RequestError: connect ETIMEDOUT
npm error command failed
npm error command sh -c node install.js
```

**解决方案**:
```bash
# Linux/macOS
ELECTRON_MIRROR=https://npmmirror.com/mirrors/electron/ npm install

# Windows PowerShell
$env:ELECTRON_MIRROR="https://npmmirror.com/mirrors/electron/"
npm install

# Windows CMD
set ELECTRON_MIRROR=https://npmmirror.com/mirrors/electron/
npm install
```

### 问题2: Electron无法启动 (Linux特有)

**错误信息**:
```
process.type is undefined
require('electron') 返回字符串而不是对象
```

**原因**: 环境变量`ELECTRON_RUN_AS_NODE=1`导致Electron以Node模式运行

**解决方案**:
```bash
# 临时解决
unset ELECTRON_RUN_AS_NODE
unset ELECTRON_NO_ATTACH_CONSOLE
npm start

# 或使用提供的启动脚本
./start.sh
```

### 问题3: Linux缺少依赖库

**错误信息**:
```
error while loading shared libraries: xxx.so
```

**解决方案**:
```bash
# Ubuntu/Debian
sudo apt-get install libgtk-3-0 libnotify4 libnss3 libxss1 libxtst6 xdg-utils libatspi2.0-0 libdrm2 libgbm1 libxcb-dri3-0

# Fedora
sudo dnf install gtk3 libnotify nss libXScrnSaver libXtst xdg-utils at-spi2-core libdrm mesa-libgbm libxcb

# Arch Linux
sudo pacman -S gtk3 libnotify nss libxss libxtst xdg-utils at-spi2-core libdrm mesa
```

### 问题4: Windows沙盒错误

**解决方案**:
在[package.json](package.json)中已配置自动处理，如仍有问题可手动禁用沙盒：

```json
"start": "electron . --no-sandbox"
```

---

## 🔧 开发环境配置

### 推荐IDE
- **Visual Studio Code** (推荐)
  - 插件: ESLint, Prettier, JavaScript Debugger

### 调试模式
```bash
# 开发模式（打开DevTools）
npm run dev

# 或者
npm start
# 然后按 Ctrl+Shift+I (Windows/Linux) 或 Cmd+Option+I (macOS) 打开开发者工具
```

---

## 📝 配置文件说明

### package.json
- `main`: 主进程入口文件
- `scripts.start`: 启动命令（已处理环境变量问题）
- `scripts.dev`: 开发模式启动

### start.sh (Linux专用)
自动清除可能干扰Electron的环境变量，确保GUI模式正常启动

### .npmrc (可选)
配置npm镜像和Electron下载源：
```
registry=https://registry.npmmirror.com
ELECTRON_MIRROR=https://npmmirror.com/mirrors/electron/
```

## 使用流程

1. **登录**：启动后进入登录界面，输入用户名密码或点击"游客体验"
2. **查看角色**：登录后显示已有角色列表
3. **启动角色**：点击角色卡片的"启动"按钮，角色将显示在桌面上
4. **桌面交互**：
   - 拖动角色移动位置
   - 单击角色显示提示
   - 双击角色打开AI助手窗口
5. **AI对话**：在助手窗口中与AI伙伴聊天

## 技术栈

- **框架**：Electron 28+
- **前端**：原生 HTML/CSS/JavaScript
- **动画**：CSS3 动画
- **后端**：Node.js（待集成）
- **AI**：待接入 OpenAI/DALL-E/SDXL

## IPC 通信事件

### 主进程监听事件
- `login-success`：登录成功，传递用户数据
- `launch-desktop-pet`：启动桌面宠物，传递角色数据
- `open-assistant`：打开AI助手窗口
- `close-window`：关闭指定窗口
- `logout`：退出登录

## 窗口说明

### 1. 登录窗口
- 尺寸：400x500
- 功能：用户登录、游客模式

### 2. 主窗口
- 尺寸：1000x700（最小800x600）
- 功能：角色列表、创建角色、设置

### 3. 桌面宠物窗口
- 尺寸：200x200
- 特性：透明背景、无边框、置顶、可拖动
- 功能：显示角色、交互动画、双击打开助手

### 4. AI助手窗口
- 尺寸：900x700（最小700x500）
- 功能：对话、记忆、任务、设置

## 下一步开发计划

### Day 1 - AI生成与角色管理
- [ ] 接入DALL-E/SDXL API
- [ ] 实现图片上传和描述输入
- [ ] 图片处理（抠图、裁剪）
- [ ] 角色数据存储

### Day 2 - 动画与对话
- [ ] 角色多状态渲染
- [ ] Canvas/PixiJS动画引擎
- [ ] 接入大模型API
- [ ] 实现对话功能

### Day 3 - 记忆与优化
- [ ] 记忆系统实现
- [ ] 主动关心逻辑
- [ ] 性能优化
- [ ] 打包测试

## 开发注意事项

1. **窗口管理**：所有窗口创建和销毁都通过主进程的 WindowManager
2. **IPC通信**：渲染进程与主进程通过 ipcRenderer/ipcMain 通信
3. **透明窗口**：桌面宠物使用 `transparent: true` 和 `frame: false`
4. **拖动功能**：使用 `-webkit-app-region: drag/no-drag` 控制拖动区域

## License

MIT
