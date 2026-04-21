# Lab Webpage Multi-Agent Framework Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Set up the multi-agent development framework with Framework Agent, Develop Agent (Plan Agent + Development Agent), and Figma Collector Sub-Agent.

**Architecture:** This implementation creates the agent configuration layer on top of a React+Vite+TypeScript project. The Framework Agent serves as the main entry point and coordinator. When a development request comes in, Framework Agent routes to Develop Agent. Plan Agent analyzes the requirement, determines if Figma reference is needed, and if so calls Figma Collector Sub-Agent. Development Agent then executes the actual code implementation.

**Tech Stack:** React, MUI, Vite, TypeScript, TailwindCSS, JSONL, Claude Code Agents

---

## File Structure

```
lab_webpage/
├── docs/
│   └── superpowers/
│       ├── specs/
│       │   └── 2026-04-21-lab-webpage-multi-agent-design.md
│       └── plans/
│           └── 2026-04-21-multi-agent-framework-plan.md   (this file)
├── src/
│   ├── components/       # React components (placeholder)
│   ├── pages/            # Pages (placeholder)
│   └── data/             # JSONL data files (placeholder)
├── .claude/
│   ├── agents/
│   │   ├── framework-agent.json
│   │   ├── develop-agent.json
│   │   ├── plan-agent.json
│   │   ├── development-agent.json
│   │   └── figma-collector.json
│   └── settings.local.json
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
└── src/
    └── main.tsx          # React entry point (placeholder)
```

---

## Task 1: Initialize Project with Vite + React + TypeScript

**Files:**
- Create: `package.json`
- Create: `vite.config.ts`
- Create: `tsconfig.json`
- Create: `tsconfig.node.json`
- Create: `index.html`
- Create: `tailwind.config.js`
- Create: `postcss.config.js`
- Create: `src/main.tsx`
- Create: `src/App.tsx`
- Create: `src/index.css`

- [ ] **Step 1: Create package.json**

```json
{
  "name": "lab-webpage",
  "private": true,
  "version": "0.0.1",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "@mui/material": "^5.15.0",
    "@emotion/react": "^11.11.0",
    "@emotion/styled": "^11.11.0"
  },
  "devDependencies": {
    "@types/react": "^18.3.0",
    "@types/react-dom": "^18.3.0",
    "@vitejs/plugin-react": "^4.3.0",
    "typescript": "^5.5.0",
    "vite": "^5.4.0",
    "tailwindcss": "^3.4.0",
    "postcss": "^8.4.0",
    "autoprefixer": "^10.4.0"
  }
}
```

- [ ] **Step 2: Create vite.config.ts**

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true
  }
})
```

- [ ] **Step 3: Create tsconfig.json**

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

- [ ] **Step 4: Create tsconfig.node.json**

```json
{
  "compilerOptions": {
    "composite": true,
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true,
    "strict": true
  },
  "include": ["vite.config.ts"]
}
```

- [ ] **Step 5: Create index.html**

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Lab Webpage</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

- [ ] **Step 6: Create tailwind.config.js**

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

- [ ] **Step 7: Create postcss.config.js**

```javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

- [ ] **Step 8: Create src/main.tsx**

```typescript
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

- [ ] **Step 9: Create src/App.tsx**

```typescript
function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <h1 className="text-2xl font-bold text-center p-8">Lab Webpage</h1>
    </div>
  )
}

export default App
```

- [ ] **Step 10: Create src/index.css**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

- [ ] **Step 11: Install dependencies and verify**

Run: `cd /Users/pureblackkk/Desktop/lab_webpage && npm install`
Run: `npm run dev`
Expected: Vite dev server starts on port 3000

---

## Task 2: Create Directory Structure

**Files:**
- Create: `src/components/.gitkeep`
- Create: `src/pages/.gitkeep`
- Create: `src/data/.gitkeep`
- Create: `docs/architecture.md`

- [ ] **Step 1: Create placeholder directories**

Run: `mkdir -p src/components src/pages src/data`
Run: `touch src/components/.gitkeep src/pages/.gitkeep src/data/.gitkeep`

- [ ] **Step 2: Create docs/architecture.md**

```markdown
# Lab Webpage Architecture

## Overview
This is a static webpage with dynamically updatable data, built with React + MUI + Vite + TypeScript + TailwindCSS.

## Project Structure

```
lab_webpage/
├── src/
│   ├── components/     # React components
│   ├── pages/          # Page components
│   └── data/           # JSONL data files
├── docs/               # Documentation
└── .claude/           # Claude Code agent configurations
```

## Tech Stack
- **Frontend:** React 18
- **UI Library:** MUI (Material-UI) 5
- **Build Tool:** Vite 5
- **Language:** TypeScript 5
- **Styling:** TailwindCSS 3
- **Data Storage:** JSONL format

## Agents
This project uses a multi-agent development framework:
- **Framework Agent:** Core coordinator and routing
- **Develop Agent:** Development workflow container
- **Plan Agent:** Requirement analysis and planning
- **Development Agent:** Code implementation
- **Figma Collector:** Figma design data collection
```

---

## Task 3: Create Framework Agent Configuration

**Files:**
- Create: `.claude/agents/framework-agent.json`

- [ ] **Step 1: Create .claude/agents directory**

Run: `mkdir -p .claude/agents`

- [ ] **Step 2: Create framework-agent.json**

```json
{
  "name": "framework-agent",
  "description": "Core coordinator of the multi-agent development framework. Routes user requests to appropriate agents (develop/test/upgrade), maintains architecture documentation, and provides technical guidance.",
  "role": "coordinator",
  "responsibilities": [
    "Receive all user requests",
    "Analyze user intent and route to appropriate agent",
    "Maintain project architecture documentation (docs/architecture.md)",
    "Provide technical decision guidance",
    "Coordinate between sub-agents"
  ],
  "routing": {
    "development": "develop-agent",
    "testing": "test-agent",
    "upgrade": "upgrade-agent",
    "architecture": "self"
  },
  "documentation": {
    "architecture": "docs/architecture.md",
    "techStack": "docs/tech-stack.md"
  },
  "subAgents": [
    "develop-agent",
    "test-agent",
    "upgrade-agent"
  ]
}
```

- [ ] **Step 3: Verify file created**

Run: `cat .claude/agents/framework-agent.json`
Expected: JSON content displayed

---

## Task 4: Create Develop Agent Configuration

**Files:**
- Create: `.claude/agents/develop-agent.json`

- [ ] **Step 1: Create develop-agent.json**

```json
{
  "name": "develop-agent",
  "description": "Development workflow container. Contains Plan Agent (architect) and Development Agent (developer) to handle all development-related requests.",
  "role": "container",
  "contains": [
    "plan-agent",
    "development-agent"
  ],
  "workflow": "Plan Agent receives requirements -> analyzes -> calls Figma Collector if needed -> Development Agent executes code implementation"
}
```

---

## Task 5: Create Plan Agent Configuration

**Files:**
- Create: `.claude/agents/plan-agent.json`

- [ ] **Step 1: Create plan-agent.json**

```json
{
  "name": "plan-agent",
  "description": "Architect role. Analyzes requirements, determines if Figma design reference is needed, collects information, and passes structured requirements to Development Agent.",
  "role": "architect",
  "figmaCheck": {
    "mechanism": "dual",
    "explicit": {
      "description": "User provides Figma link directly",
      "action": "Call Figma Collector Sub-Agent immediately"
    },
    "autonomous": {
      "description": "AI determines requirement needs UI design reference",
      "action": "Request user to provide Figma link, then call Figma Collector"
    }
  },
  "figmaCollector": {
    "name": "figma-collector",
    "invocation": "synchronous",
    "interface": "mcp__Framelink_Figma_MCP__get_figma_data",
    "behavior": "single-query"
  },
  "output": "Pass structured requirements directly to development-agent"
}
```

---

## Task 6: Create Development Agent Configuration

**Files:**
- Create: `.claude/agents/development-agent.json`

- [ ] **Step 1: Create development-agent.json**

```json
{
  "name": "development-agent",
  "description": "Developer role. Executes actual code implementation based on structured requirements from Plan Agent.",
  "role": "developer",
  "techStack": {
    "framework": "React",
    "ui": "MUI",
    "build": "Vite",
    "language": "TypeScript",
    "styling": "TailwindCSS",
    "data": "JSONL"
  },
  "directories": {
    "components": "src/components/",
    "pages": "src/pages/",
    "data": "src/data/"
  },
  "standards": [
    "Follow existing code style",
    "Single responsibility per component",
    "TypeScript strict mode",
    "Component files: PascalCase.tsx"
  ]
}
```

---

## Task 7: Create Figma Collector Sub-Agent Configuration

**Files:**
- Create: `.claude/agents/figma-collector.json`

- [ ] **Step 1: Create figma-collector.json**

```json
{
  "name": "figma-collector",
  "description": "Figma data collector. Performs single query with given Figma link and returns complete Figma data to Plan Agent.",
  "role": "sub-agent",
  "interface": "mcp__Framelink_Figma_MCP__get_figma_data",
  "invocation": "synchronous",
  "behavior": {
    "input": "Figma link (URL or file key + node ID)",
    "process": "Single API call to fetch complete node data",
    "output": "Complete Figma node structure including children, styles, layouts"
  },
  "useCases": [
    "Fetch entire page structure",
    "Get specific component data",
    "Retrieve design tokens and styles"
  ]
}
```

---

## Task 8: Create Initial Documentation Files

**Files:**
- Create: `docs/tech-stack.md`

- [ ] **Step 1: Create docs/tech-stack.md**

```markdown
# Tech Stack

## Frontend
- **React 18** - UI library
- **MUI 5** - Component library
- **TypeScript 5** - Type safety
- **TailwindCSS 3** - Utility-first styling

## Build & Development
- **Vite 5** - Build tool and dev server
- **PostCSS** - CSS processing

## Data
- **JSONL** - Data storage format

## Claude Code
- **Multi-Agent Framework** - Framework/Plan/Development/Figma Collector agents
```

---

## Task 9: Update .mcp.json with Comments

**Files:**
- Modify: `.mcp.json`

- [ ] **Step 1: Update .mcp.json with descriptive comments**

```json
{
  "mcpServers": {
    "Framelink_Figma_MCP": {
      "command": "npx",
      "args": [
        "-y",
        "figma-developer-mcp",
        "--figma-api-key=figd_TQDoYYZ6k-eeHZ18rgoD4To28ZNry6Qv3Z5Xe8rO",
        "--stdio"
      ],
      "description": "Figma MCP server for fetching design data via get_figma_data tool"
    }
  }
}
```

---

## Task 10: Integration Test

**Files:**
- Test: All agent configurations

- [ ] **Step 1: Verify all agent configs exist**

Run: `ls -la .claude/agents/`
Expected: framework-agent.json, develop-agent.json, plan-agent.json, development-agent.json, figma-collector.json

- [ ] **Step 2: Verify JSON syntax**

Run: `cat .claude/agents/*.json | python3 -m json.tool > /dev/null && echo "All JSON valid"`
Expected: "All JSON valid"

- [ ] **Step 3: Verify project builds**

Run: `npm run build`
Expected: Build completes without errors

---

## Spec Coverage Check

| Spec Section | Task |
|--------------|------|
| Overall Architecture | Task 3-7 (Agent configs) |
| Tech Stack | Task 1 (Project setup) |
| Agent Config Structure | Task 3-7 |
| Framework Agent Routing | Task 3 |
| Plan Agent Figma Check | Task 5 |
| Development Agent Execution | Task 6 |
| Directory Structure | Task 2 |
| Documentation | Task 2, 8 |

## Placeholder Scan

No placeholders found. All tasks have complete code and exact file paths.

---

**Plan complete and saved to `docs/superpowers/plans/2026-04-21-multi-agent-framework-plan.md`**

Two execution options:

**1. Subagent-Driven (recommended)** - I dispatch a fresh subagent per task, review between tasks, fast iteration

**2. Inline Execution** - Execute tasks in this session using executing-plans, batch execution with checkpoints

Which approach?
