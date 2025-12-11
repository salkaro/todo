# Modern Todo App

A clean, minimal todo application built with Next.js 16, Chakra UI, and drag-and-drop functionality.

## Features

- ✨ **Clean, modern UI** - Notion/Doneit-inspired design
- 🌓 **Dark Mode** - Toggle between light and dark themes
- 🎯 **Drag & Drop** - Reorder todos with @dnd-kit
- 💾 **Session Storage** - All data persists in browser session
- 📝 **Rich Editing** - Drawer interface for title, description, and due dates
- ✅ **Completion Tracking** - Mark todos as complete with visual feedback
- 📱 **Fully Responsive** - Works beautifully on mobile and desktop
- 🎨 **Chakra UI** - Accessible, themeable components

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **UI Library**: Chakra UI v3
- **Drag & Drop**: @dnd-kit (core + sortable)
- **Icons**: Lucide React
- **Language**: TypeScript
- **Styling**: Chakra UI components

## Getting Started

### Prerequisites

- Node.js 20+ installed
- npm or yarn package manager

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with Chakra provider
│   ├── page.tsx            # Main todo app page
│   └── providers.tsx       # Chakra UI provider setup
├── components/
│   ├── TodoItem.tsx        # Individual todo card with drag handle
│   └── TodoDrawer.tsx      # Right-side drawer for editing
├── types/
│   └── todo.ts            # TypeScript type definitions
└── utils/
    └── storage.ts         # SessionStorage helpers
```

## How It Works

### Storage

All todos are stored in `sessionStorage` under the key `'todos'`. This means:
- Data persists during the browser session
- Data is cleared when you close the tab/window
- No backend required

### Features Walkthrough

1. **Toggle Theme**: Click the sun/moon icon in the top right
2. **Add a Todo**: Click "Add Todo" button (compact size)
3. **Edit Details**: Click any todo to open the drawer
4. **Reorder**: Drag the grip handle to reorder
5. **Mark Complete**: Click the checkbox
6. **Delete**: Open drawer and click the trash icon

### Due Date Labels

- Shows "Today" for today's date
- Shows "Tomorrow" for next day
- Shows "Month DD" for other dates
- Red highlight for overdue items

## Customization

### Change Colors

Edit the Chakra UI theme in [src/app/providers.tsx](src/app/providers.tsx):

```tsx
import { ChakraProvider, defaultSystem } from '@chakra-ui/react';

// Customize defaultSystem or create your own theme
```

### Modify Storage

To use `localStorage` instead of `sessionStorage`, edit [src/utils/storage.ts](src/utils/storage.ts):

```tsx
// Change this line:
sessionStorage.setItem(STORAGE_KEY, JSON.stringify(todos));

// To this:
localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
```

## Contributing

This is a single-page app designed to be simple and self-contained. Feel free to fork and modify for your needs!

## License

MIT
