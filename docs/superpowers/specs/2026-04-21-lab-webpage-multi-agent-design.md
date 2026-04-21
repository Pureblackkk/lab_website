# Lab Webpage Multi-Agent Development Framework Design

**Date:** 2026-04-21
**Status:** Approved

---

## 1. Overall Architecture

```
Framework Agent (Core Coordinator)
├── Role: Coordinator + Architecture Guardian + Technical Advisor
├── Responsibilities:
│   ├── Receive all user requests
│   ├── Maintain project architecture documentation (docs/architecture.md)
│   ├── Provide technical decision guidance
│   └── Route to appropriate sub-agents
└── Config: `.claude/agents/framework-agent.json`

Develop Agent (Development Type Container)
├── Role: Entry point for development workflows
├── Contains:
│   ├── Plan Agent (Architect)
│   └── Development Agent (Developer)
└── Config: `.claude/agents/develop-agent.json`

Plan Agent
├── Role: Architect, responsible for analysis and planning
├── Responsibilities:
│   ├── Receive user development requirements
│   ├── Determine if Figma design reference is needed (dual mechanism)
│   ├── Call Figma Collector Sub-Agent to fetch data
│   └── Invoke Development Agent with collected information
└── Config: `.claude/agents/plan-agent.json`

Development Agent
├── Role: Developer, responsible for executing code implementation
├── Responsibilities:
│   ├── Receive requirement information from Plan Agent
│   └── Execute actual code development
└── Config: `.claude/agents/development-agent.json`

Figma Collector Sub-Agent
├── Role: Figma data collector
├── Responsibilities:
│   ├── Perform single query with given Figma link
│   └── Return complete Figma data
└── Config: `.claude/agents/figma-collector.json`
```

---

## 2. Tech Stack

- **Frontend Framework:** React
- **UI Library:** MUI (Material-UI)
- **Build Tool:** Vite
- **Language:** TypeScript
- **Styling:** TailwindCSS
- **Data Storage:** JSONL format

---

## 3. Agent Configuration File Structure

```
.claude/
├── agents/
│   ├── framework-agent.json     # Framework Agent definition
│   ├── develop-agent.json       # Develop Agent container definition
│   ├── plan-agent.json          # Plan Agent definition
│   ├── development-agent.json    # Development Agent definition
│   └── figma-collector.json      # Figma Collector Sub-Agent definition
└── settings.json                # Main configuration
```

---

## 4. Framework Agent Routing Behavior

### Routing Logic

```
User Request
    ↓
Framework Agent Analyzes Intent
    ↓
├── "development" related → Route to Develop Agent
├── "testing" related → Route to Test Agent (not implemented yet)
├── "upgrade" related → Route to Upgrade Agent (not implemented yet)
└── Architecture/technical questions → Framework Agent handles directly
```

### User Interaction Modes

- **Default:** Framework Agent automatically understands intent and routes
- **Explicit:** `/develop [requirement]` directly specifies Develop Agent
- **Mixed:** User can say "help me develop xxx" to trigger automatic routing

### Architecture Guardian Responsibilities

- Maintain `docs/architecture.md` - Project architecture documentation
- Maintain `docs/tech-stack.md` - Tech stack specifications
- Provide technical decision guidance

---

## 5. Plan Agent Figma Check Mechanism

### Dual Trigger

```
User Requirement
    ↓
Plan Agent Analyzes
    ↓
├── User provided Figma link? → Directly call Figma Collector
│
└── User did not provide link?
        ↓
    Plan Agent Autonomous Decision:
    "Does this requirement need to reference UI design?"
        ↓
    ├── Yes → Call Figma Collector (need user to confirm link)
    └── No → Pass directly to Development Agent
```

### Figma Collector Invocation

- **Invocation Mode:** Synchronous wait
- **Interface:** `mcp__Framelink_Figma_MCP__get_figma_data`
- **Behavior:** Single query with link, return complete data

---

## 6. Development Agent Execution

### Execution Flow

```
Plan Agent Passes Requirements
    ↓
Development Agent Understands Requirements
    ↓
├── Need to create/modify page components
├── Need to update styles (TailwindCSS / MUI)
├── Need to handle data (JSONL)
└── ...
    ↓
Execute Code Development
    ↓
Return Results to Framework Agent / User
```

### Tech Stack Constraints

- React + MUI + Vite + TypeScript + TailwindCSS
- Data storage: JSONL format
- Component directory: `src/components/`
- Data directory: `data/`

### Development Standards

- Follow project's existing code style
- Single responsibility for components
- Type safety (TypeScript strict)

---

## 7. Information Flow

- **Plan Agent → Development Agent:** Direct invocation, passing structured requirement information
- **Figma Collector → Plan Agent:** Return Figma data (synchronous)

---

## 8. Initial Implementation Steps

### Step 1: Create Project Base Structure

```
lab_webpage/
├── src/
│   ├── components/     # React components
│   ├── pages/          # Pages
│   └── data/           # JSONL data files
├── docs/
│   └── architecture.md # Project architecture documentation
├── .claude/
│   └── agents/         # Agent configuration files
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
└── tailwind.config.js
```

### Step 2: Configure Framework Agent

- Create `framework-agent.json`
- Define routing logic
- Connect Plan / Development Agent

### Step 3: Configure Develop Agent + Plan Agent + Development Agent

- Create agent configuration files
- Define Figma check logic
- Define development execution flow

### Step 4: Test and Verify

- Can Framework Agent route correctly?
- Can Plan Agent determine Figma requirements correctly?
- Can Development Agent execute development normally?

---

## 9. Future Scope (Subsequent Iterations)

- **Test Agent** - Testing type agent
- **Upgrade Agent** - Upgrade type agent
- **Automatic Data Update Mechanism**
