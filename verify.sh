#!/usr/bin/env bash
set -e
for f in src/App.jsx src/main.jsx src/styles.scss src/hooks/useTodos.js src/components/TodoItem.jsx src/components/Icon.jsx; do
  test -s "$f" && echo "OK   $f"
done
npm run build && echo "OK   build passed"
