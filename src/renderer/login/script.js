const { ipcRenderer } = require('electron');

// 登录表单提交
document.getElementById('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;

  // TODO: 实际项目中调用后端API验证
  console.log('登录请求:', { username, password });

  // 模拟登录成功
  const userData = {
    id: Date.now(),
    username: username,
    token: 'mock-token-' + Date.now()
  };

  // 通知主进程登录成功
  ipcRenderer.send('login-success', userData);
});

// 游客登录
document.getElementById('guestLogin').addEventListener('click', () => {
  const guestData = {
    id: 'guest',
    username: '游客用户',
    token: 'guest-token'
  };

  ipcRenderer.send('login-success', guestData);
});

// 注册和忘记密码（TODO）
document.getElementById('registerLink').addEventListener('click', (e) => {
  e.preventDefault();
  alert('注册功能开发中...');
});

document.getElementById('forgotLink').addEventListener('click', (e) => {
  e.preventDefault();
  alert('找回密码功能开发中...');
});
