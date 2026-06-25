# 贡献指南

感谢你对 AI Desktop Companion 项目的关注！

## 开发环境设置

### 1. Fork 并克隆项目
```bash
git clone https://github.com/your-username/ai-desktop-companion.git
cd ai-desktop-companion
```

### 2. 安装依赖
```bash
# 国内用户推荐使用镜像
cp .npmrc.example .npmrc
npm install
```

### 3. 启动开发模式
```bash
npm run dev
```

## 项目结构

```
ai-desktop-companion/
├── src/
│   ├── main/              # 主进程
│   │   └── index.js       # Electron主进程，窗口管理
│   └── renderer/          # 渲染进程（前端）
│       ├── login/         # 登录窗口
│       ├── main/          # 主窗口（角色管理）
│       ├── desktop-pet/   # 桌面宠物窗口
│       └── assistant/     # AI助手窗口
├── package.json           # 项目配置
├── start.sh              # Linux启动脚本
└── README.md             # 项目说明
```

## 开发规范

### 代码风格
- 使用2空格缩进
- 使用单引号字符串
- 函数命名使用驼峰命名法
- 常量使用大写加下划线

### Git提交规范
```
feat: 新功能
fix: 修复bug
docs: 文档更新
style: 代码格式调整
refactor: 重构
test: 测试相关
chore: 构建/工具相关
```

示例：
```bash
git commit -m "feat: 添加角色编辑功能"
git commit -m "fix: 修复桌面宠物拖动问题"
```

## 主进程与渲染进程通信

### IPC事件列表

#### 渲染进程 → 主进程
```javascript
// 登录成功
ipcRenderer.send('login-success', userData);

// 启动桌面宠物
ipcRenderer.send('launch-desktop-pet', characterData);

// 打开AI助手
ipcRenderer.send('open-assistant');

// 关闭窗口
ipcRenderer.send('close-window', windowName);

// 退出登录
ipcRenderer.send('logout');
```

#### 主进程 → 渲染进程
```javascript
// 发送数据到渲染进程
mainWindow.webContents.send('event-name', data);
```

## 常见开发任务

### 添加新窗口
1. 在 `src/renderer/` 下创建新目录
2. 创建 `index.html`, `style.css`, `script.js`
3. 在 `src/main/index.js` 的 `WindowManager` 中添加窗口创建方法
4. 添加IPC事件处理

### 接入AI API
1. 在项目根目录创建 `.env` 文件
2. 添加API密钥：
   ```
   OPENAI_API_KEY=your_key_here
   ANTHROPIC_API_KEY=your_key_here
   ```
3. 使用 `dotenv` 加载环境变量
4. 在主进程或渲染进程中调用API

### 调试技巧

#### 主进程调试
```bash
# 启动时打开主进程调试
npm start -- --inspect-brk=5858
# 然后在Chrome打开 chrome://inspect
```

#### 渲染进程调试
- 按 `Ctrl+Shift+I` (Windows/Linux) 或 `Cmd+Option+I` (macOS)
- 或在代码中添加：
  ```javascript
  mainWindow.webContents.openDevTools();
  ```

## 测试

### 手动测试流程
1. 启动应用 `npm start`
2. 测试登录功能（正常登录、游客模式）
3. 测试角色列表（启动、编辑、删除）
4. 测试桌面宠物（拖动、点击、双击）
5. 测试AI助手（聊天、标签切换）

## 提交Pull Request

1. 创建新分支
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. 进行开发并提交
   ```bash
   git add .
   git commit -m "feat: 你的功能描述"
   ```

3. 推送到你的fork
   ```bash
   git push origin feature/your-feature-name
   ```

4. 在GitHub上创建Pull Request

## 需要帮助？

- 查看 [README.md](README.md) 了解项目概述
- 查看 [Issues](https://github.com/your-username/ai-desktop-companion/issues) 了解待解决问题
- 加入讨论区提问

## License

MIT
