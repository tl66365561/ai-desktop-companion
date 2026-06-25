#!/bin/bash

# 清除可能干扰Electron GUI模式的环境变量
unset ELECTRON_RUN_AS_NODE
unset ELECTRON_NO_ATTACH_CONSOLE

# 启动应用
echo "正在启动 AI Desktop Companion..."
npm start
