# Lab Website Entry Point Design

## Date: 2026-04-21

## Overview

实现 Lab Website 的入口页面和主页面切换功能，包含 Entry Page（入口页）和 Main Page（主页面），以及点击圆形图标后的圆形扩散过渡效果。

## User Requirements

1. **Entry Page**: 页面加载时展示的入口页面
   - 左侧：蓝色圆形图标（含 "?"）+ "Novice" 标签
   - 右侧：蓝色圆形图标（含 "!"）+ "Knowledge"/"Visualization" 标签
   - 中间：两个重叠的圆形 Logo（不参与点击）
   - 图标使用 SVG 资源：`assets/question-icon.svg`、`assets/exclamation-icon.svg`
   - 点击圆形图标后切换到 Main Page

2. **Main Page**: 主页面
   - 右上角导航栏：ABOUT、NEW & EVENTS、RESEARCH AND AWARDS、VIDEO、TEAM
   - 包含多个研究项目展示卡片
   - 展示论文和获奖信息

3. **Transition**: 点击圆形图标后使用圆形扩散效果切换到主页面

4. **Data**: 使用 JSONL 文件管理 Research and Awards 数据

## Architecture

```
lab_webpage/
├── src/
│   ├── assets/                # 静态资源（SVG/PNG icons）
│   │   ├── lab-logo.svg       # Lab 图标（main-page 左上角）
│   │   ├── question-icon.svg  # Entry page 左侧 ? 图标
│   │   └── exclamation-icon.svg # Entry page 右侧 ! 图标
│   ├── components/
│   │   ├── common/            # 公共组件
│   │   │   └── LabLogo.tsx    # Lab 图标组件（多次使用）
│   │   ├── entry-page/       # Entry Page
│   │   │   └── EntryPage.tsx  # 入口页面
│   │   ├── main-page/        # Main Page
│   │   │   └── MainPage.tsx   # 主页面
│   │   └── navigation/       # 导航栏
│   │       └── Navigation.tsx # 导航栏（支持横置/竖置）
│   ├── data/
│   │   └── research.jsonl    # 研究项目数据
│   ├── pages/
│   │   └── Home.tsx          # 主页容器，处理 Entry/Main 切换
│   └── App.tsx               # 应用入口
└── public/                   # 静态文件
```

## Components Design

### 1. LabLogo.tsx (公共组件)

**Purpose:** Lab 图标组件，用于 MainPage 左上角，后续多次使用

**Props:**
- `variant?: 'full' | 'icon-only'` - 完整版本或仅图标版本

**Source:** `assets/lab-logo.svg`

### 2. Home.tsx (页面容器)

**State:**
- `showMainPage: boolean` - 控制显示 Entry 还是 Main Page

**Behavior:**
- 管理 Entry/Main 页面切换状态
- 处理圆形扩散动画的触发和完成回调
- 当动画完成后显示 MainPage

### 3. EntryPage.tsx

**Layout (基于 Entry Page 图片):**
- 全屏 1920x1080 设计尺寸，响应式适配
- 左侧：蓝色圆形内含 "?" + 下方 "Novice" 标签（可点击）
- 右侧：蓝色圆形内含 "!" + 下方 "Knowledge"/"Visualization" 标签（可点击）
- 中间：两个重叠的圆形 Logo（不参与点击）
- 点击左侧或右侧圆形图标，触发圆形扩散效果进入主页面

**Props:**
- `onEnter: () => void` - 点击图标时的回调

**Assets:**
- `assets/question-icon.svg` - 左侧 ? 图标
- `assets/exclamation-icon.svg` - 右侧 ! 图标

### 4. MainPage.tsx

**Layout:**
- 左上角 LabLogo (x: 40, y: 40)
- 右上角 Navigation (x: 1190, y: 72)
- 研究项目展示区域
- 各模块内容区域

### 5. Navigation.tsx

**Items:**
- ABOUT
- NEW & EVENTS
- RESEARCH AND AWARDS
- VIDEO
- TEAM

**Layout Variants:**
- `horizontal`: 横置排列（当前 Main Page 使用，位于右上角）
- `vertical`: 竖置排列（后续切换到左侧）

**Props:**
```typescript
interface NavigationProps {
  variant: 'horizontal' | 'vertical';
  position?: 'top-right' | 'left-side';
}
```

**Style:**
- Inter 字体，Semi Bold，14px
- 字母间距 16%
- horizontal: 水平排列，40px 间距
- vertical: 垂直排列，32px 间距

**预留实现：** 通过 `variant` prop 切换布局，后续可通过 React Context 或 URL 参数统一控制全局导航样式

## Animation Design

### 圆形扩散效果 (Circle Reveal)

1. 用户点击圆形图标
2. 点击的图标位置作为圆心
3. 圆形半径从 0 扩展到覆盖整个屏幕 (约 1500px)
4. 动画时长: 600ms，ease-out 缓动
5. 动画结束后，隐藏 EntryPage，显示 MainPage

**Implementation:**
- 使用 CSS `clip-path: circle()` 或 SVG mask
- React state 控制动画触发
- `onAnimationEnd` 回调通知容器切换页面

## Styling

- 使用 TailwindCSS 工具类
- 颜色参考 Figma:
  - Primary: #5F6F89 (深蓝灰)
  - Secondary: #90A0BF (浅蓝灰)
  - Background: #FFFFFF
  - Card Background: #F8F8F8
  - Text: #000000

## Implementation Order

1. 创建 folder structure（assets, common, entry-page, main-page, navigation）
2. 创建 assets/ 文件，导入 SVG 图标资源
3. 创建 Home.tsx 容器组件（状态管理）
4. 创建 common/LabLogo.tsx（Lab 图标组件）
5. 创建 entry-page/EntryPage.tsx（入口页面，引用 SVG 图标）
6. 创建 navigation/Navigation.tsx（导航栏，支持横置/竖置）
7. 创建 main-page/MainPage.tsx（主页面框架）
8. 实现圆形扩散动画
9. 集成测试

**Note:** ResearchCard 和 research.jsonl 暂不实现，后续模块需要时再添加

## Dependencies

无新增依赖，使用现有:
- React 18
- MUI 5
- TailwindCSS 3
- TypeScript 5
