# Daymark

A fast, keyboard-friendly to-do app built with React, SCSS and Vite. The header fills as you finish tasks.

## Features

- Add, edit, complete and delete tasks, with undo for deletions
- High, medium and low priority
- Due dates with overdue highlighting
- Filter by status and search by text
- Saved in the browser with `localStorage`
- Automatic light and dark themes, responsive layout

## Requirements

Node.js 18 or newer.

## Getting started

```bash
npm install
npm run dev
```

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Serve the production build |
| `bash verify.sh` | Check source files and run the build |

## Project structure

```
src/
├── components/   Icon.jsx, TodoItem.jsx
├── hooks/        useTodos.js
├── App.jsx
├── main.jsx
└── styles.scss
```

## Keyboard

`Enter` adds or saves a task. `Escape` cancels an edit.

## Data

Tasks stay in your browser. Nothing is sent to a server.
