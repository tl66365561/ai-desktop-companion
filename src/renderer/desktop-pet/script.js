const { ipcRenderer } = require('electron');

const petCharacter = document.getElementById('petCharacter');
const petBubble = document.getElementById('petBubble');

// 显示气泡提示
function showBubble(text, duration = 3000) {
  petBubble.textContent = text;
  petBubble.classList.add('show');

  setTimeout(() => {
    petBubble.classList.remove('show');
  }, duration);
}

// 初始显示
setTimeout(() => {
  showBubble('你好呀~ 双击我打开聊天！', 4000);
}, 1000);

// 单击事件
petCharacter.addEventListener('click', () => {
  petCharacter.classList.add('happy');
  showBubble('点我干嘛~ 😊');

  setTimeout(() => {
    petCharacter.classList.remove('happy');
  }, 500);
});

// 双击事件 - 打开AI助手窗口
petCharacter.addEventListener('dblclick', () => {
  console.log('双击打开AI助手');
  ipcRenderer.send('open-assistant');
  showBubble('正在打开聊天窗口...', 2000);
});

// 鼠标悬停
petCharacter.addEventListener('mouseenter', () => {
  const greetings = [
    '想和我聊天吗？',
    '有什么可以帮你的？',
    '我在这里哦~',
    '双击打开完整界面！'
  ];
  const randomGreeting = greetings[Math.floor(Math.random() * greetings.length)];
  showBubble(randomGreeting, 2000);
});

// 定时随机说话（每30秒）
setInterval(() => {
  const randomMessages = [
    '记得多喝水哦~',
    '该休息一下啦！',
    '今天过得怎么样？',
    '我一直在这里陪着你~',
    '需要我帮忙吗？'
  ];
  const randomMessage = randomMessages[Math.floor(Math.random() * randomMessages.length)];
  showBubble(randomMessage, 4000);
}, 30000);
