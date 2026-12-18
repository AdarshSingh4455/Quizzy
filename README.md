# Quizzy — Gamified HCL & Custom Quiz Arena (Web + Android APK Ready)

An interactive, gamified quiz and placement preparation platform built with React, TypeScript, Tailwind CSS, and Vite — designed for both desktop web and Android APK distribution via Capacitor.

## Key Features

- **Light & Dark Theme Toggle**: Switch seamlessly from the top header bar (`localStorage` persisted).
- **Daily Streak & Combo Multipliers**: Tracks daily active practice streaks, longest daily streak, best question combo streak, XP, and rank levels.
- **Mock Test Arena (5 Full Recruitment Mocks)**:
  - **HCL-Mock Test (85 Qs)**: Core CS Fundamentals (`40 Qs`) + Aptitude Quant & LR (`45 Qs`)
  - **HCL Expected Assessment 2026 (40 Qs)**: High-probability HCLTech OA pattern
  - **HCL Berribot AI Assessment Mock (30 Qs)**: Technical probing + debugging + STAR behavioral
  - **SD Freshers Comprehensive Mock (27 Qs)**: 25 MCQs + 2 Subjective Coding problems with scratchpad & reference solution
  - **CS Technical Objective Mock (35 Qs)**
- **Topic Practice Sets (Strict 15–25 Qs per Set + Trick Playbooks)**:
  - Every oversized question bank is cleanly split into focused **15–25 question sets** (Blood Relation, Distance & Direction Parts 1–2, Coding-Decoding Parts 1–5, Percentage Parts 1–5, Competitive Time & Work Parts 1–2, Verbal Reasoning, Logical Reasoning Mixed, Quantitative Aptitude, Analytical Reasoning, and Critical Reasoning).
  - Each Practice Set opens a dedicated **Trick Playbook** first with valid formulas, golden rules, and worked examples.
- **Interactive Learning Hub**: Dedicated **Learn** tab with **10–12 question guided Learning Sets** (2 questions per pattern) for Logical Reasoning, Quantitative Aptitude, Core CS, and Verbal Ability.
- **Performance Analytics Dashboard**: KPI cards, Accuracy Trend line/area chart, Topic Mastery bar graph, Section Distribution donut chart, Speed vs Accuracy scatter plot, and 14-day Daily Streak activity grid.
- **History & Audit Tracker**: Searchable attempt history with timestamps, accuracy, XP, weak topics, and full question-by-question review.
- **JSON & CSV Resource Uploader**: Upload or paste custom `.json` / `.csv` banks (auto-generates distractors if options are omitted).

## Local Development

```bash
npm install
npm run dev
```

## Building Android APK (via Capacitor)

```bash
npm run build
npm install -D @capacitor/core @capacitor/cli @capacitor/android
npx cap add android
npm run apk:sync
cd android && ./gradlew assembleDebug
```

The debug APK will be generated at `android/app/build/outputs/apk/debug/app-debug.apk`.
