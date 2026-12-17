# Quizzy — Gamified HCL & Custom Quiz Arena

An interactive, gamified quiz and placement preparation web application built with React, TypeScript, Tailwind CSS, and Vite.

## Features

- **JSON & CSV Resource Uploader**: Drag & drop or paste `.json` / `.csv` question banks. Supports standard 4-option MCQs as well as Q&A pairs (with automatic smart distractor synthesis).
- **HCL-Mock Test (85 Questions)**: Built from curated placement questions with relatable options and explanations across two dedicated tracks:
  - **Core CS Fundamentals** (40 Qs: C, C++, Python, Java, OOP, DBMS/SQL, OS, CN)
  - **Aptitude, Quant & Logical Reasoning** (45 Qs: Profit & Loss, Mixtures, Time & Work, TSD, Statement & Conclusion, Assertion & Reason, Course of Action, Passages)
- **HCL Expected Assessment 2026 (40 Questions)**: Researched HCLTech Online Assessment pattern across Core CS and Aptitude/LR.
- **HCL Berribot AI Assessment Mock (30 Questions)**: Simulates Berribot conversational AI probing, code debugging, architecture trade-offs, AI/ML fundamentals, analytical puzzles, and STAR behavioral judgment.
- **Gamified Swipe Player & Animations**: Touch/mouse drag-to-swipe cards, keyboard shortcuts (`1-4`, `←/→`, `M`), spring marking animations, streak combo multipliers, floating XP popups, Web Audio sound effects, and confetti bursts.
- **Post-Test Results & Improvement Engine**: Topic-wise accuracy bars, readiness verdict, personalized improvement plan, question-by-question explanation review, and one-click **"Practice Missed / Weak Qs"** drills.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```
