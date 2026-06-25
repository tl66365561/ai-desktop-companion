# 快速启动指南

**3步开始使用 AI Desktop Companion**

---

## ⚡ 快速开始

### 步骤1: 克隆项目
```bash
git clone <repository-url>
cd ai-desktop-companion
```

### 步骤2: 安装依赖
```bash
# 国际用户
npm install

# 中国大陆用户
cp .npmrc.example .npmrc && npm install
```

### 步骤3: 启动应用
```bash
npm start
```

就这么简单！🎉

---

## 📋 使用流程

1. **登录** - 点击"游客体验"快速进入
2. **启动角色** - 点击角色卡片的"启动"按钮
3. **与宠物互动** - 桌面上会出现可拖动的宠物
4. **打开聊天** - 双击桌面宠物打开AI助手窗口

---

## ⚠️ 遇到问题？

### Electron下载慢/超时
```bash
ELECTRON_MIRROR=https://npmmirror.com/mirrors/electron/ npm install
```

### Linux启动失败
```bash
./start.sh  # 使用这个脚本代替npm start
```

### 其他问题
详细文档: [INSTALL.md](INSTALL.md)

---

## 📚 更多文档

- [完整README](README.md) - 项目详细说明
- [安装指南](INSTALL.md) - 详细安装步骤和故障排除
- [贡献指南](CONTRIBUTING.md) - 如何参与开发

---

**祝使用愉快！** 💖
