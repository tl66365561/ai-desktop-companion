# 安装指南

本文档提供详细的安装和配置步骤，适用于首次使用者。

## 目录
- [系统要求](#系统要求)
- [安装步骤](#安装步骤)
- [平台特定说明](#平台特定说明)
- [故障排除](#故障排除)
- [验证安装](#验证安装)

---

## 系统要求

### 最低要求
- **CPU**: 双核处理器
- **内存**: 4GB RAM
- **硬盘**: 500MB 可用空间
- **网络**: 首次安装需要互联网连接

### 软件要求

#### Node.js
- **版本**: 16.x 或更高（推荐 18.x LTS）
- **下载**: https://nodejs.org/

检查版本：
```bash
node --version
npm --version
```

#### 操作系统

##### Windows
- Windows 10 (64-bit) 或更高版本
- 已安装 Visual C++ Redistributable

##### macOS
- macOS 10.15 (Catalina) 或更高版本
- 已安装 Xcode Command Line Tools

##### Linux
- Ubuntu 20.04+, Debian 10+, Fedora 32+, 或其他主流发行版
- X11 或 Wayland 显示服务器
- 必需的系统库（见下方）

---

## 安装步骤

### 1. 克隆或下载项目

#### 方式A: 使用Git
```bash
git clone <repository-url>
cd ai-desktop-companion
```

#### 方式B: 下载ZIP
1. 从GitHub下载项目ZIP文件
2. 解压到任意目录
3. 打开终端/命令提示符，进入项目目录

### 2. 安装依赖

#### 国际用户（默认）
```bash
npm install
```

#### 中国大陆用户（推荐使用镜像）
```bash
# 方式1: 临时使用镜像
ELECTRON_MIRROR=https://npmmirror.com/mirrors/electron/ npm install

# 方式2: 配置.npmrc（推荐）
cp .npmrc.example .npmrc
npm install
```

**等待时间**: 首次安装可能需要5-15分钟（取决于网速和Electron下载速度）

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
# 确保启动脚本有执行权限
chmod +x start.sh

# 启动应用
./start.sh
```

---

## 平台特定说明

### Windows

#### 安装Node.js
1. 访问 https://nodejs.org/
2. 下载LTS版本安装包
3. 运行安装程序，选择默认选项
4. 重启终端以生效

#### 可能需要的额外软件
- **Visual C++ Redistributable**: 如果Electron启动失败，安装 [VC++ Redistributable](https://support.microsoft.com/en-us/help/2977003/the-latest-supported-visual-c-downloads)

### macOS

#### 安装Node.js
```bash
# 使用Homebrew（推荐）
brew install node

# 或从官网下载安装包
# https://nodejs.org/
```

#### 权限设置
首次运行可能需要在"系统偏好设置" → "安全性与隐私"中允许应用运行

### Linux

#### 安装Node.js

**Ubuntu/Debian:**
```bash
# 使用NodeSource仓库
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

**Fedora:**
```bash
sudo dnf install nodejs
```

**Arch Linux:**
```bash
sudo pacman -S nodejs npm
```

#### 安装系统依赖

**Ubuntu/Debian:**
```bash
sudo apt-get update
sudo apt-get install -y \
  libgtk-3-0 \
  libnotify4 \
  libnss3 \
  libxss1 \
  libxtst6 \
  xdg-utils \
  libatspi2.0-0 \
  libdrm2 \
  libgbm1 \
  libxcb-dri3-0 \
  libasound2
```

**Fedora:**
```bash
sudo dnf install -y \
  gtk3 \
  libnotify \
  nss \
  libXScrnSaver \
  libXtst \
  xdg-utils \
  at-spi2-core \
  libdrm \
  mesa-libgbm \
  libxcb \
  alsa-lib
```

**Arch Linux:**
```bash
sudo pacman -S \
  gtk3 \
  libnotify \
  nss \
  libxss \
  libxtst \
  xdg-utils \
  at-spi2-core \
  libdrm \
  mesa \
  alsa-lib
```

---

## 故障排除

### 问题1: npm install失败

#### 错误: `EACCES` 权限错误
```bash
# 不要使用sudo安装全局包！
# 修复npm权限
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.bashrc
source ~/.bashrc
```

#### 错误: `ETIMEDOUT` 网络超时
```bash
# 使用镜像
npm config set registry https://registry.npmmirror.com
npm config set electron_mirror https://npmmirror.com/mirrors/electron/
npm install
```

### 问题2: Electron无法启动

#### Linux: `ELECTRON_RUN_AS_NODE` 错误
```bash
# 使用提供的启动脚本
./start.sh

# 或手动清除环境变量
unset ELECTRON_RUN_AS_NODE
unset ELECTRON_NO_ATTACH_CONSOLE
npm start
```

#### 错误: 缺少共享库
```bash
# 查看缺少哪些库
ldd node_modules/electron/dist/electron

# 根据缺少的库安装对应包（见上方"安装系统依赖"）
```

### 问题3: 黑屏或白屏

#### 禁用GPU加速
修改 `package.json`:
```json
"scripts": {
  "start": "electron . --disable-gpu"
}
```

#### 清除缓存
```bash
# Linux/macOS
rm -rf ~/.config/ai-desktop-companion
rm -rf ~/Library/Application\ Support/ai-desktop-companion  # macOS

# Windows
# 删除: %APPDATA%\ai-desktop-companion
```

### 问题4: 端口冲突
如果提示端口被占用：
```bash
# Linux/macOS
lsof -i :端口号
kill -9 PID

# Windows
netstat -ano | findstr :端口号
taskkill /PID 进程ID /F
```

---

## 验证安装

### 运行测试
```bash
# 启动应用
npm start

# 应该看到：
# 1. 登录窗口弹出
# 2. 可以输入用户名/密码或点击"游客体验"
# 3. 进入主窗口看到角色列表
```

### 测试功能清单
- [ ] 登录功能正常
- [ ] 主窗口显示角色列表
- [ ] 点击"启动"可以打开桌面宠物窗口
- [ ] 桌面宠物可以拖动
- [ ] 双击桌面宠物可以打开AI助手窗口
- [ ] AI助手窗口可以切换标签

### 检查日志
如遇问题，查看日志：
```bash
# 启动时显示详细日志
npm start 2>&1 | tee app.log
```

---

## 下一步

- 阅读 [README.md](README.md) 了解项目功能
- 阅读 [CONTRIBUTING.md](CONTRIBUTING.md) 参与开发
- 查看 [Issues](https://github.com/your-username/ai-desktop-companion/issues) 报告问题

---

## 卸载

### 删除项目
```bash
cd ..
rm -rf ai-desktop-companion
```

### 清除配置（可选）
```bash
# Linux
rm -rf ~/.config/ai-desktop-companion

# macOS
rm -rf ~/Library/Application\ Support/ai-desktop-companion

# Windows
# 删除: %APPDATA%\ai-desktop-companion
```

### 清除npm缓存（可选）
```bash
npm cache clean --force
```

---

## 获取帮助

- **文档**: 查看本项目的README和CONTRIBUTING
- **Issues**: https://github.com/your-username/ai-desktop-companion/issues
- **讨论区**: https://github.com/your-username/ai-desktop-companion/discussions
