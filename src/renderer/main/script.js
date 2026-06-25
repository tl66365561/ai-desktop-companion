const { ipcRenderer } = require('electron');

// 角色数据（模拟）
let characters = [
  {
    id: 'demo-1',
    name: '小猫娘',
    description: '活泼可爱的虚拟伙伴',
    icon: '🐱'
  },
  {
    id: 'demo-2',
    name: '小柴犬',
    description: '忠诚友善的陪伴助手',
    icon: '🐶'
  }
];

// 启动按钮点击事件
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('btn-launch')) {
    const card = e.target.closest('.character-card');
    const characterId = card.dataset.id;
    const character = characters.find(c => c.id === characterId);

    console.log('启动角色:', character);

    // 通知主进程启动桌面宠物
    ipcRenderer.send('launch-desktop-pet', character);
  }
});

// 编辑按钮
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('btn-edit')) {
    const card = e.target.closest('.character-card');
    const characterId = card.dataset.id;
    alert(`编辑角色功能开发中... ID: ${characterId}`);
  }
});

// 删除按钮
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('btn-delete')) {
    const card = e.target.closest('.character-card');
    const characterId = card.dataset.id;

    if (confirm('确定要删除这个角色吗？')) {
      card.remove();
      characters = characters.filter(c => c.id !== characterId);
      console.log('角色已删除:', characterId);
    }
  }
});

// 创建角色
document.getElementById('createCharacterBtn').addEventListener('click', () => {
  alert('创建角色功能开发中...');
});

document.getElementById('createCard').addEventListener('click', () => {
  alert('创建角色功能开发中...');
});

// 退出登录
document.getElementById('logoutBtn').addEventListener('click', (e) => {
  e.preventDefault();
  if (confirm('确定要退出登录吗？')) {
    ipcRenderer.send('logout');
  }
});
