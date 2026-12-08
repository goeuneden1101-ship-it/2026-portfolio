#!/bin/bash
# Double-click to preview the built site at http://localhost:8000
# (Opening index.html directly does not load the styles: the site needs a web server.)
cd "$(dirname "$0")/업로드용-사이트" || exit 1
PORT=8000
while lsof -i :$PORT >/dev/null 2>&1; do PORT=$((PORT + 1)); done
echo "미리보기: http://localhost:$PORT"
echo "끝내려면 이 창을 닫거나 Ctrl + C 를 누르세요."
(sleep 1 && open "http://localhost:$PORT/") &
python3 -m http.server $PORT
