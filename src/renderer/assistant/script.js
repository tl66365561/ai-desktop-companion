const { ipcRenderer } = require('electron');

// Tab切换
document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', (e) => {
    e.preventDefault();

    // 更新导航激活状态
    document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
    item.classList.add('active');

    // 切换内容
    const tabName = item.dataset.tab;
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
    document.getElementById(tabName + 'Tab').classList.add('active');
  });
});

// 聊天功能
const chatMessages = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');
const sendBtn = document.getElementById('sendBtn');

// 添加消息到聊天窗口
function addMessage(content, isUser = false) {
  const messageDiv = document.createElement('div');
  messageDiv.className = `message ${isUser ? 'user' : 'assistant'}`;

  const avatarDiv = document.createElement('div');
  avatarDiv.className = 'message-avatar';
  avatarDiv.textContent = isUser ? '👤' : '🐱';

  const contentDiv = document.createElement('div');
  contentDiv.className = 'message-content';

  const p = document.createElement('p');
  p.textContent = content;
  contentDiv.appendChild(p);

  messageDiv.appendChild(avatarDiv);
  messageDiv.appendChild(contentDiv);

  chatMessages.appendChild(messageDiv);

  // 滚动到底部
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// 发送消息
function sendMessage() {
  const content = chatInput.value.trim();

  if (!content) return;

  // 添加用户消息
  addMessage(content, true);

  // 清空输入框
  chatInput.value = '';
  chatInput.style.height = 'auto';

  // TODO: 调用AI接口获取回复
  // 模拟AI回复
  setTimeout(() => {
    const responses = [
      '我明白了~ 让我想想怎么帮你！',
      '这个问题很有趣呢！',
      '我会一直陪着你的~',
      '有什么我可以帮你的吗？',
      '让我们一起解决这个问题吧！'
    ];
    const randomResponse = responses[Math.floor(Math.random() * responses.length)];
    addMessage(randomResponse, false);
  }, 1000);
}

// 发送按钮点击
sendBtn.addEventListener('click', sendMessage);

// Enter发送，Shift+Enter换行
chatInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});

// 自动调整输入框高度
chatInput.addEventListener('input', () => {
  chatInput.style.height = 'auto';
  chatInput.style.height = chatInput.scrollHeight + 'px';
});

// 清空对话
document.getElementById('clearChatBtn').addEventListener('click', () => {
  if (confirm('确定要清空所有对话吗？')) {
    chatMessages.innerHTML = '';
    addMessage('对话已清空~ 让我们重新开始吧！', false);
  }
});
