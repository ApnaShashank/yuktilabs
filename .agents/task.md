# Task List - YuktiLabs SaaS Application Build

## 🚀 Setup & Auth (Phase 1 & 2)
- [ ] Create `src/lib/db.ts` (MongoDB Connection Manager)
- [ ] Create `src/lib/auth.ts` (JWT session management, hash logic)
- [ ] Create `src/middleware.ts` (Auth routing protection middleware)
- [ ] Build `/login` Page
- [ ] Build `/register` Page
- [ ] Build `/forgot-password` Page
- [ ] Build `/reset-password` Page
- [ ] Create Auth API endpoints (login, register, logout, me)

## 📊 Dashboard & Catalog (Phase 3 & 4)
- [ ] Build `/dashboard` (Bento layout dashboard)
- [ ] Build `/dashboard/assessments` (Certifications catalog)
- [ ] Build `/assessment/[slug]` (Assessment details and Rules view)

## 🧠 Exam Engine & Anti-Cheat (Phase 5)
- [ ] Build `/assessment/[slug]/start` (Exam engine with Fullscreen & switch tab monitor)
- [ ] Build Exam Server Actions / API (starts attempt, auto-saves, submits attempt)
- [ ] Build `/assessment/result/[id]` (Passed / Failed result views)

## 🏆 Credentials & Public Verify (Phase 6)
- [ ] Build `/certificate/[certificateId]` (Crypto certificate viewer)
- [ ] Build `/verify` (Public Lookup ID view)

## 👤 Profiles, Achievements & Leaderboard (Phase 7)
- [ ] Build `/dashboard/profile` (XP progress, attempts history)
- [ ] Build `/dashboard/achievements` (Achievement badges unlocked list)
- [ ] Build `/dashboard/leaderboard` (Rank tables)
- [ ] Build `/dashboard/settings` (Personal edits and password resets)

## 👑 Admin Panel & Verification (Phase 8)
- [ ] Build `/admin` (Manage users, assessments, questions, certificates analytics)
