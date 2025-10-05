# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    # Todo List (React + TypeScript + Vite)

    A small todo list application built with React, TypeScript and Vite. This README explains how to set up the project locally, run it, and notes about features and common troubleshooting steps.

    ## Features

    - Add, remove and update tasks
    - Filter tasks (all / active / completed)
    - Persistent storage using localStorage
    - Uses React Context + useReducer for state management
    - Fast Refresh compatible (contexts moved to separate file to avoid Fast Refresh issues)

    ## Prerequisites

    - Node.js 16+ installed
    - npm (or yarn/pnpm) available
    - Recommended editor: VS Code with TypeScript and ESLint extensions

    ## Setup — Windows (PowerShell)

    Open PowerShell in the project root (`F:/todo-list/todo_list`) and run:

    ```powershell
    # install dependencies
    npm install

    # start dev server
    npm run dev
    ```

    If you prefer yarn or pnpm, replace `npm install` with `yarn` or `pnpm install` and `npm run dev` with `yarn dev` or `pnpm dev`.

    ## Available scripts

    These are defined in `package.json`:

    - `npm run dev` — start Vite dev server (Hot Module Replacement)
    - `npm run build` — build the production bundle
    - `npm run preview` — locally preview the production build
    - `npm run lint` — run ESLint

    ## Project structure (important files)

    - `index.html` — app entry HTML
    - `src/main.tsx` — React app bootstrap
    - `src/App.tsx` — root app component
    - `src/components/` — UI components
      - `TaskManagerApp.tsx` — main app component
      - `TaskItem.tsx`, `TaskFilter.tsx` — task UI
      - `ui/` — small UI primitives (button, input)
    - `src/hooks/` — custom hooks (`useTasks`, `useTaskActions`)
    - `src/store/` — state management
      - `taskSlice.ts` — reducer and action types
      - `store.tsx` — TaskProvider (now only exports components)
      - `contexts.tsx` — React contexts (moved here to ensure Fast Refresh)
    - `src/lib/utils.ts` — helper utilities
    - `src/type/type.ts` — TypeScript types

    ## Fast Refresh note

    Fast Refresh works best when a file primarily exports React components. If you see warnings about Fast Refresh or HMR not preserving state, ensure you don't export non-component values from component files. This project moves React contexts to `src/store/contexts.tsx` to avoid those issues.

    ## Troubleshooting

    - `npm run dev` exits with code 127 or "command not found":
      - Make sure Node.js and npm are installed and available in your PATH.
      - On Windows, restart your terminal after installing Node.

    - TypeScript/ESLint errors after edits:
      - Run `npm run lint` to see ESLint issues.
      - Check `tsconfig.*.json` for compiler settings; sometimes imported paths (`@/type/type`) require `tsconfig.json` `paths` configuration.

    - Fast Refresh not preserving component state after edits:
      - Confirm contexts or non-component exports are in separate files (e.g., `src/store/contexts.tsx`).

    ## Development tips

    - Use VS Code with the React and TypeScript plugins for best DX.
    - When adding new contexts, place them in `src/store/contexts.tsx` to avoid HMR issues.
    - For global styles, edit `src/index.css`.

    ## Contributing

    1. Fork the repo
    2. Create a branch for your feature/fix
    3. Open a pull request with a descriptive title and changes

    ## License

    This project doesn't include a license file by default. Add one if you plan to publish or share the project.

    ---

  