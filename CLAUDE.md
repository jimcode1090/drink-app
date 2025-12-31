# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A Vue 3 beverage recipe application built with Vite, Pinia for state management, Vue Router for navigation, and Tailwind CSS v4 for styling.

## Development Commands

### Setup
```bash
npm install
```

### Development Server
```bash
npm run dev
```
Starts Vite dev server with hot module replacement (HMR)

### Build
```bash
npm run build
```
Creates production build in `dist/` directory

### Preview Production Build
```bash
npm run preview
```
Locally preview production build

### Linting
```bash
npm run lint
```
Runs ESLint with auto-fix enabled (uses cache for performance)

### Formatting
```bash
npm run format
```
Formats code in `src/` using Prettier

## Architecture

### Tech Stack
- **Vue 3**: Composition API with `<script setup>` syntax
- **Pinia**: State management (currently no stores created)
- **Vue Router**: Client-side routing with web history mode
- **Tailwind CSS v4**: Using `@tailwindcss/vite` plugin
- **Vite**: Build tool with Vue DevTools integration

### Project Structure
- **src/main.js**: Application entry point - creates Vue app, registers Pinia and Vue Router
- **src/App.vue**: Root component with Header and RouterView
- **src/router/index.js**: Route definitions (home and favorites routes)
- **src/views/**: Page-level components (HomeView.vue, FavoritesView.vue)
- **src/components/**: Reusable components (Header.vue with navigation and search form)
- **src/assets/main.css**: Global styles and Tailwind imports
- **src/stores/**: Directory for Pinia stores (currently empty)

### Routing
Routes defined in `src/router/index.js`:
- `/` - HomeView (eagerly loaded)
- `/favorites` - FavoritesView (lazy loaded)

### Import Aliasing
`@` alias points to `src/` directory (configured in vite.config.js:16)

### ESLint Configuration
Uses ESLint flat config (`eslint.config.js`) with:
- Vue Essential rules
- Browser globals
- Prettier integration (skip formatting conflicts)
- Targets `**/*.{vue,js,mjs,jsx}` files
- Ignores dist, dist-ssr, and coverage directories

### Node Version
Requires Node.js `^20.19.0 || >=22.12.0`
