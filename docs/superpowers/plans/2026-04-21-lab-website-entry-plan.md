# Lab Website Entry Point Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 实现 Lab Website 入口页面和主页面，包含圆形扩散过渡效果

**Architecture:**
- 使用 React + TypeScript + TailwindCSS + MUI
- 页面容器 (Home.tsx) 管理 Entry/Main 状态切换
- EntryPage、MainPage、Navigation 作为独立组件
- 圆形扩散动画使用 CSS clip-path + React state 实现
- SVG 图标资源放置在 `src/assets/` 目录

**Tech Stack:** React 18, TypeScript 5, TailwindCSS 3, MUI 5, Vite 5

---

## File Structure

```
src/
├── assets/                     # SVG 图标资源
│   ├── lab-logo.svg            # Lab 图标
│   ├── question-icon.svg       # ? 图标
│   └── exclamation-icon.svg    # ! 图标
├── components/
│   ├── common/                 # 公共组件
│   │   └── LabLogo.tsx        # Lab 图标组件
│   ├── entry-page/            # Entry Page
│   │   └── EntryPage.tsx      # 入口页面
│   ├── main-page/             # Main Page
│   │   └── MainPage.tsx       # 主页面
│   └── navigation/            # 导航栏
│       └── Navigation.tsx      # 导航栏
├── pages/
│   └── Home.tsx               # 页面容器
├── App.tsx                    # 应用入口（修改）
└── index.css                  # 全局样式（修改）
```

---

## Tasks

### Task 1: Create Folder Structure and Assets

**Files:**
- Create: `src/assets/` directory
- Create: `src/components/common/` directory
- Create: `src/components/entry-page/` directory
- Create: `src/components/main-page/` directory
- Create: `src/components/navigation/` directory

**Assets to create (placeholder SVGs based on Figma):**

- `src/assets/lab-logo.svg` - Two overlapping circles logo
- `src/assets/question-icon.svg` - Blue circle with "?" symbol
- `src/assets/exclamation-icon.svg` - Blue circle with "!" symbol

**Steps:**

- [ ] **Step 1: Create folder structure**

Run: `mkdir -p src/assets src/components/common src/components/entry-page src/components/main-page src/components/navigation`

- [ ] **Step 2: Create lab-logo.svg**

Create `src/assets/lab-logo.svg` with two overlapping circles (based on Figma center logo)

- [ ] **Step 3: Create question-icon.svg**

Create `src/assets/question-icon.svg` - blue circle background with white "?" text centered

- [ ] **Step 4: Create exclamation-icon.svg**

Create `src/assets/exclamation-icon.svg` - blue circle background with white "!" text centered

- [ ] **Step 5: Commit**

```bash
git add src/assets/ src/components/
git commit -m "feat: create folder structure and SVG assets"
```

---

### Task 2: Create LabLogo Component

**Files:**
- Create: `src/components/common/LabLogo.tsx`

**LabLogo.tsx:**
```tsx
import React from 'react';
import LabLogoSvg from '../../assets/lab-logo.svg';

interface LabLogoProps {
  variant?: 'full' | 'icon-only';
  className?: string;
}

const LabLogo: React.FC<LabLogoProps> = ({ variant = 'full', className = '' }) => {
  return (
    <div className={`lab-logo ${variant} ${className}`}>
      <img src={LabLogoSvg} alt="Lab Logo" className="w-auto h-auto" />
    </div>
  );
};

export default LabLogo;
```

**Steps:**

- [ ] **Step 1: Create LabLogo.tsx**

Write the LabLogo component to `src/components/common/LabLogo.tsx`

- [ ] **Step 2: Commit**

```bash
git add src/components/common/LabLogo.tsx
git commit -m "feat: create LabLogo component"
```

---

### Task 3: Create Navigation Component

**Files:**
- Create: `src/components/navigation/Navigation.tsx`

**Navigation.tsx:**
```tsx
import React from 'react';

export interface NavigationProps {
  variant: 'horizontal' | 'vertical';
  position?: 'top-right' | 'left-side';
}

const Navigation: React.FC<NavigationProps> = ({ variant = 'horizontal', position = 'top-right' }) => {
  const items = ['ABOUT', 'NEW & EVENTS', 'RESEARCH AND AWARDS', 'VIDEO', 'TEAM'];

  const baseClasses = 'font-semibold tracking-widest text-sm text-black';

  const horizontalClasses = 'flex flex-row gap-10 items-center';
  const verticalClasses = 'flex flex-col gap-8';

  const positionClasses = position === 'top-right' ? 'justify-end' : 'justify-start';

  const containerClasses = `${baseClasses} ${variant === 'horizontal' ? horizontalClasses : verticalClasses} ${positionClasses}`;

  return (
    <nav className={containerClasses}>
      {items.map((item) => (
        <span key={item} className="cursor-pointer hover:opacity-70 transition-opacity">
          {item}
        </span>
      ))}
    </nav>
  );
};

export default Navigation;
```

**Steps:**

- [ ] **Step 1: Create Navigation.tsx**

Write the Navigation component to `src/components/navigation/Navigation.tsx`

- [ ] **Step 2: Commit**

```bash
git add src/components/navigation/Navigation.tsx
git commit -m "feat: create Navigation component with horizontal/vertical variants"
```

---

### Task 4: Create EntryPage Component

**Files:**
- Create: `src/components/entry-page/EntryPage.tsx`

**EntryPage.tsx:**
```tsx
import React from 'react';
import QuestionIconSvg from '../../../assets/question-icon.svg';
import ExclamationIconSvg from '../../../assets/exclamation-icon.svg';

interface EntryPageProps {
  onEnter: () => void;
}

const EntryPage: React.FC<EntryPageProps> = ({ onEnter }) => {
  return (
    <div className="fixed inset-0 bg-white flex items-center justify-center overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-white" />

      {/* Left side: Question icon + Novice label */}
      <div className="absolute left-[360px] top-[435px] flex flex-col items-center cursor-pointer group"
           onClick={onEnter}>
        <div className="w-[49px] h-[49px] rounded-full bg-[#5F6F89] flex items-center justify-center group-hover:scale-110 transition-transform">
          <img src={QuestionIconSvg} alt="?" className="w-6 h-6" />
        </div>
        <span className="mt-3 text-[#5F6F89] font-bold text-lg tracking-wide">Novice</span>
      </div>

      {/* Right side: Exclamation icon + Knowledge/Visualization labels */}
      <div className="absolute right-[360px] top-[435px] flex flex-col items-center cursor-pointer group"
           onClick={onEnter}>
        <div className="w-[49px] h-[49px] rounded-full bg-[#90A0BF] flex items-center justify-center group-hover:scale-110 transition-transform">
          <img src={ExclamationIconSvg} alt="!" className="w-6 h-6" />
        </div>
        <div className="mt-3 text-right">
          <span className="block text-[#5F6F89] font-bold text-lg tracking-wide">Knowledge</span>
          <span className="block text-[#60708A] font-bold text-xl tracking-wide">Visualization</span>
        </div>
      </div>

      {/* Center: Overlapping circles logo (not clickable) */}
      <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <div className="relative w-[87px] h-[63px]">
          <img src={LabLogoSvg} alt="Logo" className="w-full h-full" />
        </div>
      </div>
    </div>
  );
};

export default EntryPage;
```

**Note:** Import LabLogoSvg at the top.

**Steps:**

- [ ] **Step 1: Create EntryPage.tsx**

Write the EntryPage component to `src/components/entry-page/EntryPage.tsx`

- [ ] **Step 2: Commit**

```bash
git add src/components/entry-page/EntryPage.tsx
git commit -m "feat: create EntryPage component"
```

---

### Task 5: Create MainPage Component

**Files:**
- Create: `src/components/main-page/MainPage.tsx`

**MainPage.tsx:**
```tsx
import React from 'react';
import LabLogo from '../common/LabLogo';
import Navigation from '../navigation/Navigation';

const MainPage: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-white overflow-auto">
      {/* Top-left: LabLogo */}
      <div className="absolute left-[40px] top-[40px]">
        <LabLogo variant="icon-only" />
      </div>

      {/* Top-right: Navigation */}
      <div className="absolute right-[1190px] top-[72px]">
        <Navigation variant="horizontal" position="top-right" />
      </div>

      {/* Main content area - placeholder for future modules */}
      <div className="pt-[150px] px-20">
        <h1 className="text-4xl font-bold text-gray-800">Welcome to Our Lab</h1>
        <p className="mt-4 text-gray-600">Modules coming soon: ABOUT, NEWS & EVENTS, RESEARCH, VIDEO, TEAM</p>
      </div>
    </div>
  );
};

export default MainPage;
```

**Steps:**

- [ ] **Step 1: Create MainPage.tsx**

Write the MainPage component to `src/components/main-page/MainPage.tsx`

- [ ] **Step 2: Commit**

```bash
git add src/components/main-page/MainPage.tsx
git commit -m "feat: create MainPage component"
```

---

### Task 6: Create Home Page Container with Circle Reveal Animation

**Files:**
- Create: `src/pages/Home.tsx`
- Modify: `src/App.tsx`

**Home.tsx:**
```tsx
import React, { useState, useRef } from 'react';
import EntryPage from '../components/entry-page/EntryPage';
import MainPage from '../components/main-page/MainPage';

type PageState = 'entry' | 'transitioning' | 'main';

const Home: React.FC = () => {
  const [pageState, setPageState] = useState<PageState>('entry');
  const [clickPosition, setClickPosition] = useState<{ x: number; y: number } | null>(null);
  const circleRef = useRef<HTMLDivElement>(null);

  const handleEnter = (event: React.MouseEvent) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    setClickPosition({ x, y });
    setPageState('transitioning');
  };

  const handleAnimationEnd = () => {
    if (pageState === 'transitioning') {
      setPageState('main');
    }
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden">
      {/* Entry Page */}
      <div
        className={`absolute inset-0 transition-opacity duration-300 ${
          pageState === 'entry' ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <EntryPage onEnter={handleEnter} />
      </div>

      {/* Circle reveal overlay */}
      {pageState === 'transitioning' && clickPosition && (
        <div
          ref={circleRef}
          className="absolute inset-0 bg-white z-50 animate-circle-reveal"
          style={{
            clipPath: `circle(0% at ${clickPosition.x}px ${clickPosition.y}px)`,
          }}
          onAnimationEnd={handleAnimationEnd}
        />
      )}

      {/* Main Page */}
      <div
        className={`absolute inset-0 transition-opacity duration-300 ${
          pageState === 'main' ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <MainPage />
      </div>
    </div>
  );
};

export default Home;
```

**Steps:**

- [ ] **Step 1: Create Home.tsx**

Write the Home container component to `src/pages/Home.tsx`

- [ ] **Step 2: Update App.tsx**

```tsx
import Home from './pages/Home';

function App() {
  return <Home />;
}

export default App;
```

- [ ] **Step 3: Add circle reveal animation to index.css**

Add to `src/index.css`:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@keyframes circle-reveal {
  from {
    clip-path: circle(0% at var(--click-x) var(--click-y));
  }
  to {
    clip-path: circle(150% at var(--click-x) var(--click-y));
  }
}

.animate-circle-reveal {
  animation: circle-reveal 600ms ease-out forwards;
  --click-x: 50%;
  --click-y: 50%;
}
```

- [ ] **Step 4: Commit**

```bash
git add src/pages/Home.tsx src/App.tsx src/index.css
git commit -m "feat: implement Home container with circle reveal animation"
```

---

### Task 7: Integration and Verification

**Files:**
- Verify: All components render correctly
- Verify: Click transitions from Entry to Main page
- Verify: Animation plays smoothly

**Steps:**

- [ ] **Step 1: Run dev server**

Run: `npm run dev`

Expected: Dev server starts without errors

- [ ] **Step 2: Verify Entry Page renders**

Open browser - should see Entry Page with left ? icon + Novice and right ! icon + Knowledge/Visualization

- [ ] **Step 3: Verify click transition**

Click either icon - should see circle reveal animation expanding from click position

- [ ] **Step 4: Verify Main Page shows**

After animation completes, should see Main Page with LabLogo top-left and Navigation top-right

- [ ] **Step 5: Final commit**

```bash
git add -A
git commit -m "feat: complete lab website entry point implementation"
```

---

## Spec Coverage Check

- [x] Entry Page with left ? icon + Novice label
- [x] Entry Page with right ! icon + Knowledge/Visualization labels
- [x] Center overlapping logo (not clickable)
- [x] Click triggers circle reveal animation
- [x] Main Page with LabLogo top-left
- [x] Main Page with Navigation top-right
- [x] Navigation supports horizontal/vertical variants (for future use)

## Dependencies

None - using existing:
- React 18
- MUI 5
- TailwindCSS 3
- TypeScript 5
- Vite 5
