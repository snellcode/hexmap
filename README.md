# Hexmap

## Get Started

```
### install
deno install

### dev server
deno task dev

### dev server with port
deno task dev --port=5174

### build
deno task build

```

## Created With

### Create App Template

```
deno run -A npm:create-vite@latest --template react-ts
```

### .gitignore

```
# custom

tsconfig.*.tsbuildinfo
```

### TS Linting (both app and node)

```
    /* Linting */
    // "strict": true,
    // "noUnusedLocals": true,
    // "noUnusedParameters": true,
    // "noFallthroughCasesInSwitch": true,
    // "noUncheckedSideEffectImports": true
```

### TS App compilerOptions

```

    "types": ["vite/client"],
    "paths": {
      "src/*": ["./src/*"]
    }
```

### Vite config

```
import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import packageJson from "./package.json";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    "import.meta.env.VITE_BUILD_TIME": Math.ceil(Date.now() / 1000),
    "import.meta.env.VITE_VERSION": JSON.stringify(packageJson.version),
  },
  resolve: {
    alias: {
      src: resolve(__dirname, "./src"),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        api: "modern",
      },
    },
  },
});

```

### Add Node Types and Sass to Dev Dependencies

```
deno add --dev npm:@types/node
```

```
"sass": "1.77.8",
```

### Delete vite d.ts file

```
# it's not needed, because we have this in the TS Config file
rm src/vite-env.d.ts
```

### Packages / Dependencies

```
# font awesome

deno add npm:@fortawesome/fontawesome-svg-core
deno add npm:@fortawesome/free-solid-svg-icons
deno add npm:@fortawesome/react-fontawesome

# error boundary
deno add npm:react-error-boundary

# loadable (code split routes)
deno add npm:@loadable/component

# react router
deno add npm:react-router-dom

# lodash
deno add npm:lodash

# csv parser
deno add npm:papaparse

# useDebounce
deno add npm:@uidotdev/usehooks

```

### Eslint notes

```
# always off

      "react-hooks/exhaustive-deps": "off",
      "@typescript-eslint/no-explicit-any": "off",

# during dev, sometime add this

"@typescript-eslint/no-unused-vars": "off",
```

### Custom Component Organization

- src
  - index.tsx (main file)
  - layout (app shell)
  - components (re-usable functional)
  - routes (with folder for each page path)
  - services (business logic, non TSX code)
  - style (scss global styles)

### Original Readme Below

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type aware lint rules:

- Configure the top-level `parserOptions` property like this:

```js
export default tseslint.config({
  languageOptions: {
    // other options...
    parserOptions: {
      project: ["./tsconfig.node.json", "./tsconfig.app.json"],
      tsconfigRootDir: import.meta.dirname,
    },
  },
});
```

- Replace `tseslint.configs.recommended` to `tseslint.configs.recommendedTypeChecked` or `tseslint.configs.strictTypeChecked`
- Optionally add `...tseslint.configs.stylisticTypeChecked`
- Install [eslint-plugin-react](https://github.com/jsx-eslint/eslint-plugin-react) and update the config:

```js
// eslint.config.js
import react from "eslint-plugin-react";

export default tseslint.config({
  // Set the react version
  settings: { react: { version: "18.3" } },
  plugins: {
    // Add the react plugin
    react,
  },
  rules: {
    // other rules...
    // Enable its recommended rules
    ...react.configs.recommended.rules,
    ...react.configs["jsx-runtime"].rules,
  },
});
```
