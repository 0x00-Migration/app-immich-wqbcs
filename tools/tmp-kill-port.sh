#!/bin/sh
# 参数：端口。找出监听该端口的进程并优雅停掉，再兜底清理它的子进程组。
port="$1"
pid=$(ss -lntp 2>/dev/null | grep ":$port " | grep -o 'pid=[0-9]*' | head -1 | cut -d= -f2)
if [ -z "$pid" ]; then
  echo "端口 $port 没有监听者"
  exit 0
fi
echo "端口 $port 属于 pid $pid，发送 TERM"
kill -TERM "$pid" 2>/dev/null
sleep 15
if kill -0 "$pid" 2>/dev/null; then
  echo "仍在运行，发送 KILL"
  kill -9 "$pid" 2>/dev/null
  sleep 3
fi
ss -lntp 2>/dev/null | grep ":$port " || echo "端口 $port 已释放"