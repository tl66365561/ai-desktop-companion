#!/usr/bin/env node

/**
 * 跨平台启动脚本
 * 清除可能干扰Electron的环境变量
 */

const { spawn } = require('child_process');
const path = require('path');

// 清除环境变量
delete process.env.ELECTRON_RUN_AS_NODE;
delete process.env.ELECTRON_NO_ATTACH_CONSOLE;

// 获取electron路径
const electronPath = require('electron');

// 获取项目根目录
const projectRoot = path.join(__dirname, '..');

// 启动参数
const args = [projectRoot, ...process.argv.slice(2)];

console.log('🚀 启动 AI Desktop Companion...\n');

// 启动Electron
const child = spawn(electronPath, args, {
  stdio: 'inherit',
  env: process.env
});

child.on('close', (code) => {
  process.exit(code || 0);
});

child.on('error', (err) => {
  console.error('❌ 启动失败:', err.message);
  process.exit(1);
});
