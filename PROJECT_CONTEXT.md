# PROJECT_CONTEXT.md — YuktiLabs Platform Documentation

YuktiLabs is a secure, gamified, and cryptographically verified **Skill Assessment & Certification Platform** built for developers, students, and recruiters.

---

## 1. Project Overview

### What is YuktiLabs
YuktiLabs is a Next.js 16 Web Application designed to test, validate, and verify software engineering skills. Unlike traditional platforms that award badges for participation or course completion, YuktiLabs requires candidates to clear strict, proctored, and timed evaluations (with a minimum score of 70%) to claim digital credentials.

### Why It Exists
The tech recruiting landscape is plagued by two fundamental issues:
1. **Resume Inflation:** Candidates easily list frameworks and technologies they only have a surface-level familiarity with.
2. **Credential Dilution:** Online courses hand out participation-based certificates, making it difficult for recruiters to separate true skill from mere attendance.

YuktiLabs shifts the focus from **attendance** to **capability**.

### Problems It Solves
- **Resume Verification Bottleneck:** Recruiters can scan a candidate's custom YuktiLabs profile or certificate ID to instantly inspect score breakdowns, time taken, and verification status.
- **Cheating and Plagiarism:** Timed test sessions feature active proctoring checks—such as fullscreen locking, copy/paste disabling, and tab switching detection—to preserve evaluation integrity.
- **Engagement Churn:** An arena-like gamified dashboard tracking streaks, experience points (XP), levels, seasonal quests, and leaderboard rankings incentivizes ongoing skill refinement.

### Target Users
- **Software Engineers & Students:** Individuals looking to prove their expertise in specific technical domains with shareable, secure certificates.
- **Recruiters & Hiring Managers:** Talent acquisition professionals seeking high-integrity, pre-screened technical assessments to verify a candidate's actual competency.

### Platform Vision
To create a trustless verification standard for software engineering talent, enabling hiring pipelines that bypass traditional resume-filtering and resume-scanning in favor of verified skill profiles.

### Long Term Roadmap
- **Dynamic Coding Environments:** In-browser compilers, interpreters, and system design sandboxes.
- **Enterprise Team Dashboards:** Custom assessment creation, candidate bulk-invites, and hiring pipelines.
- **AI-Driven Written Evaluation:** Deep LLM evaluation of coding assignments and written engineering explanations (expanding beyond keywords).
- **GitHub & Portfolio Scraping:** Automatic scoring of open-source contributions integrated directly into user profiles.

---

## 2. Brand Identity

- **Website Name:** YuktiLabs (From Sanskrit *Yukti* — meaning strategy, reasoning, solution, or device).
- **Logo Concept:** A clean chemical flask/beaker emitting coding particles, representing the scientific testing of engineering skills in a laboratory environment.
- **Tagline:** `Prove Your Skills. Not Your Attendance.`
- **Mission:** Provide a secure, verified, and engaging standard of technical skill validation.
- **Vision:** Standardize technical hiring based on verifiable competence, eliminating resume fraud.

### Palette & Design System
YuktiLabs utilizes a highly premium, clean Light Mode layout with vibrant Orange highlights and flat borders.

| Variable Name | Hex Code / Value | Functional Description |
| :--- | :--- | :--- |
| `--color-dark` | `#FFFFFF` | Canvas base layout background (configured semantically) |
| `--color-surface` | `#F9FAFB` | Light-grey backing for sections, code boxes, and tables |
| `--color-card` | `#FFFFFF` | Base container color for Bento grids and sidebars |
| `--color-accent` | `#FF4D00` | Vibrant orange brand signature accent color |
| `--color-accent-hover`| `#E04400` | Deeper shade of orange used on interactive hovers |
| `--color-muted` | `#6B7280` | Grey tone for placeholder texts and secondary details |
| `--color-success` | `#10B981` | Vibrant emerald green for correct answers, passed states |
| `--color-danger` | `#EF4444` | Crimson red for failed states, warning boundaries |
| `--color-border-dark` | `rgba(0,0,0,0.08)`| Soft subtle border coloring enclosing widgets |

### Typography
- **Heading Font:** Space Grotesk (Neo-brutalist geometric sans-serif)
- **Body Font:** Plus Jakarta Sans (Highly readable modern sans-serif)
- **Monospace Font:** JetBrains Mono (For codes, tables, metadata, and timestamps)

### Design Philosophy
A minimalist, high-contrast tech dashboard layout utilizing:
- **Symmetrical Bento Grids:** For dense metrics presentation on dashboard profiles.
- **Micro-Animations:** Subtle elements floating slow/reverse, loading shimmers, and bouncing assets.
- **Paper-Cut Borders:** Precise thin borders (`rgba(0,0,0,0.08)`) with clean rectangular/rounded bounds (e.g., `rounded-3xl` for widgets).

---

## 3. Tech Stack

```mermaid
graph TD
  User[Client Browser] -->|React 19 / Framer Motion| FE[Frontend App Router]
  FE -->|Server Actions| SA[Secure Backend Actions]
  SA -->|jose / JWT verification| MW[Edge Middleware.ts]
  SA -->|Native Driver| DB[(MongoDB Database)]
  SA -->|html2canvas / api.qrserver.com| CERT[Certificate Engine]
```

- **Core Framework:** Next.js 16.3.0 (App Router)
- **Frontend Library:** React 19.2.8
- **Database:** MongoDB 7.5.0 (Native Node Driver, pooled client)
- **Styling:** Tailwind CSS v4 (Using PostCSS integration)
- **Authentication:** JWT (Cookie-based session) using `jsonwebtoken` + `bcryptjs` on Node environments and `jose` on Edge middleware.
- **Client Icons:** `@phosphor-icons/react`
- **Certificate Export:** `html2canvas` (Dynamic import to avoid blocking load speed)
- **Deployment:** Vercel Hosting with Serverless / Edge execution boundaries

---

## 4. Complete Folder Structure

```text
yuktilabs/
├── .agents/                 # Workspace-specific custom agent configuration rules
├── public/                  # Static assets (images, logos, vectors)
│   ├── only-logo.png        # Icon-only logo
│   └── full-logo.png        # Full horizontal logotype
├── src/
│   ├── app/                 # Next.js App Router root directory
│   │   ├── (auth)/          # Authenticated routes group grouping auth flow screens
│   │   │   ├── login/       # Login page
│   │   │   ├── register/    # Sign up page
│   │   │   ├── forgot-pw/   # Reset password initialization trigger
│   │   │   └── reset-pw/    # Update user password page
│   │   ├── actions/         # Next.js Server Actions (Consolidated business logic)
│   │   │   ├── admin.ts     # Admin panel data getters, notification triggers, CRUD
│   │   │   ├── assessment.ts# Test generation, answers saving, grading, verification
│   │   │   ├── auth.ts      # Account registration, sessions, update profile
│   │   │   └── user.ts      # Profile progress percentage calculator, settings update
│   │   ├── admin/           # Administrative portal entry routing
│   │   ├── assessment/      # Evaluation environment routing
│   │   │   ├── [slug]/      # Test detail landing & enrollment portal page
│   │   │   │   ├── rules/   # Rules display screen
│   │   │   │   └── start/   # Locked-down proctored test arena workspace
│   │   │   └── result/      # Test results page displaying grade/score
│   │   │       └── [id]/    # Individual attempt summary page
│   │   ├── certificate/     # Public certificate views
│   │   │   └── [certificateId]/ # Detailed printable landscape certificate viewer
│   │   ├── dashboard/       # Candidate panel layout routing
│   │   │   ├── achievements/# Milestone achievements unlock page
│   │   │   ├── assessments/ # Timed assessment catalog list page
│   │   │   ├── certificates/# Earned credentials portal page
│   │   │   ├── leaderboard/ # Global XP rankings board
│   │   │   ├── profile/     # Public and candidate profile metrics dashboard
│   │   │   ├── search/      # Global search portal interface
│   │   │   └── settings/    # Profile configurations page
│   │   ├── verify/          # Verification lookup validation page
│   │   ├── layout.tsx       # Root layout font bindings, SEO meta definitions
│   │   ├── globals.css      # Core theme colors, transitions, animations
│   │   └── middleware.ts    # Session parsing edge protection middleware
│   ├── components/          # Reusable React components UI modules
│   └── lib/                 # Core server helpers
│       ├── auth.ts          # Session helper, signing keys config, cookies
│       ├── db.ts            # MongoDB connection initializer pooling
│       └── seed.ts          # Default DB seeding data rules (runs on startup)
```

---

## 5. Routing Documentation

| Path | Purpose | Features | Components Used | Server Actions / API | Access Permissions |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `/` | Landing Page | Marketing intro, testimonials, FAQS, quick verify modal | `Navbar`, `Hero`, `Metrics`, `AssessmentsGrid`, `FaqAccordion`, `Footer`, `CertificateVerifyModal` | `checkAuthSession`, `getAssessmentsAction` | Public (Unauthenticated) |
| `/login` | Account access | Validates credentials, restores active streaks | `loginUser` | Public (Redirects to dashboard if logged in) |
| `/register` | Sign up | User enrollment, initial avatar generation via Dicebear | `registerUser` | Public (Redirects to dashboard if logged in) |
| `/forgot-password`| Reset request | Simulates recovery link | `requestPasswordReset` | Public |
| `/reset-password` | Update password | Modifies password | `updateProfileSettings` | Public |
| `/dashboard` | User Dashboard | Bento grids, progress stats, season quests, recommendations | `DashboardNav`, `MobileBottomNav` | `connectToDatabase` | Candidate Only |
| `/dashboard/assessments` | Exam catalog | Filterable grid of language/developer evaluations | `AssessmentsGrid` | `getAssessmentsAction` | Candidate Only |
| `/dashboard/certificates` | Earned certs | Displays list of issued certificates with links | `CertificateShowcase` | `connectToDatabase` | Candidate Only |
| `/dashboard/leaderboard` | Global Arena | Leaderboard rank listings by XP | `Leaderboard` | `connectToDatabase` | Candidate Only |
| `/dashboard/profile` | Candidate Profile| Layout of candidate scores, level progresses, evaluation history | `connectToDatabase` | Candidate Only |
| `/dashboard/search` | Global Search | Searches assessments, certificates, categories, leaderboard, and user logs | `globalSearchAction` | Candidate Only |
| `/dashboard/settings` | Profile settings| Tabs: Personal details, Education, Security, Privacy, Custom avatar | `SettingsContainer`, `CustomSelect` | `updateUserSettings`, `deleteUserAccount` | Candidate Only |
| `/dashboard/achievements` | Milestone Badges| Unlocks system trophies based on XP, streaks, and certificates | `connectToDatabase` | Candidate Only |
| `/assessment/[slug]` | Assessment intro| Description, exam requirements, key skills covered, enrollment check | `EnrollButton` | `checkEnrollmentAction`, `getActiveAttemptAction` | Candidate Only |
| `/assessment/[slug]/rules` | Proctor rules | Enforces checklist review before launching fullscreen proctor | Candidate Only |
| `/assessment/[slug]/start` | Proctor Arena | Locked-down proctored workspace, MCQ tabs, written textarea, timers | `WarningModal`, `SubmitConfirmModal` | `getAssessmentQuestions`, `createAttempt`, `saveAttemptProgressAction`, `submitAttempt` | Candidate Only |
| `/assessment/result/[id]` | Score details | Displays percentage, pass/fail status, rewards summary | `connectToDatabase` | Candidate Only |
| `/certificate/[certificateId]` | Cert display | Landscape layout certificate, print rules, download PNG, QR verification | `CertificateActions` | `connectToDatabase` | Public |
| `/verify` | Verification | Validation search tool, displays verified metrics on matching credentials | `Suspense` | `verifyCertificateAction` | Public |
| `/admin` | Admin panel | consolidated controls: stats, users, categories, assessments, questions bank, broadcasting | `AdminContainer` | `getAdminStatsAction`, `getAdminUsersAction`, `saveAssessmentAction`, `saveQuestionAction`, etc. | Admins Only |

---

## 6. Authentication Flow

### Signup
1. Candidate inputs `name`, `email`, and `password`.
2. Core checks block admin emails (matching `ADMIN_EMAIL` env variable).
3. Password hashes with a cost factor of `10` via `bcryptjs`.
4. Saves new user in the database with initial settings:
   - Starting XP: `100`
   - Starting streak: `1`
   - Role: `user`
   - Avatar: Dynamic Dicebear Initials SVG (`https://api.dicebear.com/7.x/initials/svg?seed=CandidateName`).
5. Generates JWT session cookie and redirects user to `/dashboard`.

### Login
1. Candidate inputs `email` and `password`.
2. If credentials match the hardcoded admin environments (`ADMIN_EMAIL` / `ADMIN_PASSWORD`), user logs in as `admin`.
3. If not admin, the database is queried. Passwords are compared via `bcryptjs.compare`.
4. **Streak Calculation Logic:**
   - Compares current time with `profile.lastLoginDate`.
   - If diffDays is `0` (same day), streak is preserved, no extra reward.
   - If diffDays is `1` (next day), streak increments by 1, and user gets a **daily bonus of +50 XP**.
   - If diffDays > `1`, streak resets back to `1`.
5. Updates database with the new login timestamp, streak counter, and XP increment.
6. Sets session token cookie.

### Sessions
- Token is stored in `yuktilabs_session` cookie.
- Attributes: `httpOnly: true`, `secure: true` (in production), `sameSite: "lax"`, `path: "/"`, `maxAge: 7 days`.
- Middleware decrypts the JWT payload using the Edge-compatible `jose` library to check token validity and route access parameters.

### Role Verification
- Role validation occurs at the middleware layer.
- Accessing `/admin` routes requires the session payload to have `role === "admin"`. If missing, the user is redirected to `/dashboard`.

---

## 7. User Journey

```mermaid
sequenceDiagram
  autonumber
  actor User as Candidate
  participant FE as Frontend View
  participant SA as Server Actions
  participant DB as Database
  
  User->>FE: Visit homepage (/)
  User->>FE: Create Account (/register)
  FE->>SA: registerUser(formData)
  SA->>DB: Save User Document
  SA-->>FE: Return Session Cookie
  FE->>User: Redirect to Dashboard (/dashboard)
  
  User->>FE: Select Test Catalog (/dashboard/assessments)
  User->>FE: View test overview & Enroll (/assessment/html-css)
  FE->>SA: enrollInAssessmentAction(slug)
  SA->>DB: Add Enrollment Record
  
  User->>FE: Read rules & Click Start (/assessment/html-css/start)
  FE->>SA: createAttempt(slug)
  SA->>DB: Save Attempt (startedAt, answers: {})
  FE->>FE: Lock Fullscreen, Monitor Switch Warnings
  
  loop Every 10 seconds or answer click
    FE->>SA: saveAttemptProgressAction(attemptId, answers, timeLeft)
    SA->>DB: Update Answers & time left
  end
  
  User->>FE: Click Finish and Submit
  FE->>SA: submitAttempt(attemptId, answers)
  SA->>DB: Calculate percentage, check threshold (>=70%)
  Note over SA,DB: If passed, generate digital signature and create certificate record
  SA-->>FE: Return evaluation details
  FE->>User: Redirect to Result Page (/assessment/result/attemptId)
  
  User->>FE: Click Download Certificate
  FE->>FE: Render Landscape Canvas & download PNG
```

---

## 8. Features Checklist

### Completed & Working
- [x] **User Accounts & Session Tracking:** Secure signup, logins, passwords encryption, cookies management.
- [x] **Consolidated Bento Dashboard:** Quick metrics updates, ranks calculation, recommended evaluations selector.
- [x] **Global Multi-Collection Search:** Unified search query that returns assessments, certificates, categories, leaderboard matches, and logs.
- [x] **Proctored Examination Environment:** Secure exam view with MCQ selection grids, warning modals, and proctoring.
- [x] **heartbeat Auto-Saving:** Saves candidate progress every 10 seconds and on every answer selection.
- [x] **Resume-Active Attempts:** Reloading an active test resumes from the last saved state (answers and time left).
- [x] **Proctoring Warning Actions:** Exiting fullscreen or shifting window tabs records a warning, displays an overlay, saves progress, and ejects the user back to the exam overview within 2.2 seconds.
- [x] **Written Question Keywords Checker:** Scores written answers based on length (>15 characters) and keyword matches.
- [x] **Landscape Certificate Generator:** Dynamically scaled, print-styled landscape certificate with signature and QR code.
- [x] **High-Res PNG Certificate Downloader:** Dynamic import of `html2canvas` to render the certificate card into a downloadable 3x scale PNG.
- [x] **Secure Verification Portal:** Validates credentials via URL parameters or manual verification search.
- [x] **Milestone Achievements System:** Locks and unlocks system trophies based on XP, streaks, and certificates.
- [x] **Broadcast Notification Center:** Consolidates system warnings and global administrative announcements.
- [x] **consolidated Admin Dashboard:** Tabbed controller for managing database items, stats, and notification configurations.
- [x] **Admin Database CRUD:** Full controls to create, modify, delete, and duplicate questions, assessments, and categories.

### Future Features
- [ ] **Real-time Coding Assessments:** Execution runtimes, dynamic evaluation, stdin/stdout verification.
- [ ] **Plagiarism Checker:** Copy-paste fingerprinting and coding logic structure comparisons.
- [ ] **Recruiter Dashboard:** Candidate invitations, assessment reports, and talent analytics.
- [ ] **AI Evaluation Engine:** Integrates LLM analysis for long-form answers, grading code syntax, logic flow, and edge cases.

---

## 9. Dashboard Documentation

The user dashboard displays candidate progress using a clean bento grid layout:

```text
┌───────────────────────────────────────────────┬──────────────────────────────┐
│                                               │                              │
│            Welcome Back, Candidate!           │        Daily Streak          │
│            (Start Test CTA Button)            │        (Flame Icon)          │
│                                               │                              │
├───────────────────────────────────────────────┼──────────────────────────────┤
│                                               │                              │
│            Overall Progress Metrics           │       Active Season Quest    │
│    Certs | Attempts | XP Points | Rank        │      "Constellation of       │
│                                               │           Rhythms"           │
│                                               │                              │
├───────────────────────────────────────────────┴──────────────────────────────┤
│                                                                              │
│                         Recommended Assessments                              │
│           (JavaScript, Advanced Python, Frontend Developer Path)             │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘
```

- **Welcome Banner:** Dynamic greet text utilizing logged-in candidate details.
- **Overall Progress Metrics Card:** Displays total certificates earned, attempts made, overall XP points, and global ranking.
- **Daily Streak Card:** Keeps track of login days. Features a glowing, bouncing flame icon.
- **Active Season Quest Card:** Tracks active milestones (e.g. "Constellation of Rhythms", requiring 25 quest points, currently styled as a 25-step grid).
- **Certificate Verification Widget:** Form box that queries the certificate database.
- **Recommended Assessments Grid:** Shows three card modules showcasing active programs with difficulty levels, questions, durations, and details.

---

## 10. Assessment System

### Assessment Types
- **MCQ (Multiple Choice):** Rendered as standard radio button grids.
- **True/False:** Simple binary selections.
- **Fill in the Blank:** Text input inputs mapping to precise string matches.
- **Written Questions:** Long-form text evaluation.

### Evaluation Criteria (Written Questions)
Grading long-form written responses uses a keyword matching algorithm defined in `src/app/actions/assessment.ts`:
1. Checks if the response length is greater than 15 characters.
2. Splits the correct answer string (representing keywords) into an array.
3. Scans the candidate's input for these keywords.
4. Marks the question as correct if the input matches at least `min(2, keywordCount)` keywords.

### Timer & Auto-Submit
- Timer values are fetched from the `assessments` collection database.
- Ticking occurs on the client-side using `setInterval`.
- If the timer hits zero, `handleForceSubmit` is called immediately.

### Proctoring Security Rules
- **Anti-Copy Protection:** Listens to and prevents `contextmenu`, `copy`, `cut`, and `paste` keyboard and mouse events.
- **Tab Switching Detection:** Tracks `visibilitychange` events on the document. Shifting focus away increments warning counts, shows a modal, auto-saves progress, exits fullscreen, and redirects the user out of the test environment.
- **Fullscreen Enforcement:** Tracks `fullscreenchange` events. If the user exits fullscreen, they are immediately ejected from the test environment.

---

## 11. Certificate System

### Issuance Criteria
A certificate document is issued if the attempt score is **70% or higher**.

### Certificate Metadata Schema
- `userId`: Identifier of the candidate.
- `assessmentSlug` / `assessmentTitle`: Slug and title of the assessment.
- `attemptId`: Link to the attempt document.
- `certificateNumber`: Format `YUKTI-${year}-${randomHex}`.
- `issueDate`: Date of passing.
- `candidateName`: Taken from the user document.
- `score` / `grade`: Percentage score and grade (A+, A, B+, B).
- `status`: Active or suspended state indicator.
- `digitalSignature`: SHA-256 hash of `${certificateNumber}:${userId}:${attemptId}`, shortened to 32 characters.

### QR Code Integration
Displays a QR code pointing to the verification page:
`https://api.qrserver.com/v1/create-qr-code/?size=96x96&data=https://yuktilabs.com/verify?id=${certificateNumber}`

### Print-to-PDF styles
A global css style `@media print` hides all viewport headers, buttons, and footers, rendering only the certificate card at full scale—effectively making the browser print dialog a clean "Save as PDF" tool.

---

## 12. Admin Panel

The Admin Panel (`/admin`) consolidates system management controls:

- **Dashboard Metrics:** Displays registered users, certificates issued, attempts completed, average scores, pass/fail rates, popular categories, and search queries.
- **Users Management:** Shows candidate grids, emails, XP trackers, and role management options.
- **Certificates Registry:** Registry of all certificates issued, allowing administrators to audit credentials.
- **Categories Manager:** Add, edit, or delete exam categories.
- **Assessments Configurator:** Configure settings like timers, attempts allowed, fullscreen requirements, and tab switch limits.
- **Question Bank CRUD:** Manage question bank items. Supports question duplication.
- **Broadcast System:** Send broadcast announcements (target email set to `"all"`) or user-specific alerts.
- **System Logs:** Terminal output log listing security events, enrollments, and errors.

---

## 13. Database Schema Documentation

```text
┌─────────────────┐       ┌─────────────────┐       ┌─────────────────┐
│     users       │       │   enrollments   │       │   assessments   │
├─────────────────┤       ├─────────────────┤       ├─────────────────┤
│ _id (ObjectId)  │◀┐     │ _id             │       │ _id             │
│ name            │ │     │ userId (Ref)    │       │ slug            │◀┐
│ email           │ └───  │ assessmentSlug  │──────▶│ category        │ │
│ passwordHash    │       │ enrolledAt      │       │ duration        │ │
│ role            │       └─────────────────┘       └─────────────────┘ │
│ profile         │                                                     │
│   xp, streak    │       ┌─────────────────┐       ┌─────────────────┐ │
└─────────────────┘       │    attempts     │       │    questions    │ │
  │                       ├─────────────────┤       ├─────────────────┤ │
  │                       │ _id (ObjectId)  │◀┐     │ _id             │ │
  │                       │ userId (Ref)    │ │     │ assessmentSlug  │─┘
  │                       │ assessmentSlug  │ │     │ prompt          │
  │                       │ score           │ │     │ type, options   │
  │                       │ passed          │ │     │ correctAnswer   │
  │                       │ answers (Map)   │ │     └─────────────────┘
  │                       └─────────────────┘ │
  │                                           │
  │                       ┌─────────────────┐ │
  │                       │  certificates   │ │
  │                       ├─────────────────┤ │
  │                       │ _id             │ │
  └──────────────────────▶│ userId (Ref)    │ │
                          │ attemptId (Ref) │─┘
                          │ certNumber      │
                          │ digitalSignature│
                          └─────────────────┘
```

### Collection Schemas

#### 1. `users`
```json
{
  "_id": "ObjectId",
  "name": "string",
  "email": "string",
  "passwordHash": "string",
  "role": "string",
  "createdAt": "date",
  "profile": {
    "avatarUrl": "string",
    "bio": "string",
    "xp": "number",
    "streak": "number",
    "lastLoginDate": "date",
    "personal": "object",
    "education": "object",
    "socials": "object"
  }
}
```

#### 2. `assessments`
```json
{
  "_id": "ObjectId",
  "slug": "string",
  "title": "string",
  "category": "string",
  "difficulty": "string",
  "duration": "number",
  "passingMarks": "number",
  "xpReward": "number",
  "badgeReward": "string",
  "published": "boolean",
  "comingSoon": "boolean",
  "attemptsAllowed": "number"
}
```

#### 3. `questions`
```json
{
  "_id": "ObjectId",
  "id": "string",
  "assessmentSlug": "string",
  "category": "string",
  "type": "string",
  "prompt": "string",
  "options": "array",
  "correctAnswer": "string",
  "difficulty": "string",
  "enabled": "boolean",
  "weight": "number"
}
```

#### 4. `attempts`
```json
{
  "_id": "ObjectId",
  "userId": "string",
  "assessmentSlug": "string",
  "assessmentTitle": "string",
  "score": "number",
  "passed": "boolean",
  "startedAt": "date",
  "submittedAt": "date",
  "answers": "object",
  "timeLeft": "number",
  "updatedAt": "date"
}
```

#### 5. `certificates`
```json
{
  "_id": "ObjectId",
  "userId": "string",
  "assessmentSlug": "string",
  "assessmentTitle": "string",
  "attemptId": "string",
  "certificateNumber": "string",
  "issueDate": "date",
  "candidateName": "string",
  "score": "number",
  "grade": "string",
  "status": "string",
  "version": "string",
  "verificationUrl": "string",
  "digitalSignature": "string"
}
```

#### 6. `activity_logs`
```json
{
  "_id": "ObjectId",
  "userId": "string",
  "email": "string",
  "eventName": "string",
  "metadata": "object",
  "timestamp": "date"
}
```

#### 7. `notification_logs`
```json
{
  "_id": "ObjectId",
  "title": "string",
  "message": "string",
  "targetEmail": "string",
  "read": "boolean",
  "timestamp": "date"
}
```

---

## 14. Server Actions API Reference

### Auth Actions (`src/app/actions/auth.ts`)
- `registerUser(formData)`: Registers users, hashes passwords, initializes profile metrics, and sets the session cookie.
- `loginUser(formData)`: Validates credentials, checks for admin overrides, calculates and updates login streaks, and sets the session cookie.
- `logoutUser()`: Clears the session cookie and redirects the user to the login screen.
- `requestPasswordReset(formData)`: Generates recovery links.
- `updateProfileSettings(formData)`: Modifies profile settings, changes passwords, and updates database records.
- `checkAuthSession()`: Returns login status (`isLoggedIn: boolean`).

### Assessment Actions (`src/app/actions/assessment.ts`)
- `getAssessmentQuestions(slug)`: Fetches questions by slug. Shuffles questions and option lists.
- `getAssessmentDuration(slug)`: Returns exam time limits.
- `createAttempt(slug)`: Saves new attempts in the database.
- `saveAttemptProgressAction(attemptId, answers, timeLeft)`: Periodically saves progress.
- `submitAttempt(attemptId, answers)`: Evaluates answers, calculates scores, sets pass status, issues digital certificates, and awards +250 XP.
- `verifyCertificateAction(id)`: Searches for certificates by id.
- `enrollInAssessmentAction(slug)`: Enrolls candidates in assessments and logs enrollment telemetry events.
- `checkEnrollmentAction(slug)`: Checks enrollment status.
- `trackEventAction(name, metadata)`: Logs telemetry events in `activity_logs`.

### Admin Actions (`src/app/actions/admin.ts`)
- `getAdminStatsAction()`: Aggregates metrics from `users`, `certificates`, `attempts`, and `activity_logs`.
- `getAdminUsersAction()`: Returns list of registered candidates.
- `updateUserRoleAction(userId, role)`: Changes user roles (e.g. `user` to `admin`).
- `getAdminAssessmentsAction()`: Returns list of configured evaluations.
- `saveAssessmentAction(data)`: Creates or modifies evaluations.
- `deleteAssessmentAction(id)`: Deletes evaluations.
- `getAdminQuestionsAction()`: Returns list of question bank items.
- `saveQuestionAction(data)`: Creates or modifies questions.
- `deleteQuestionAction(id)`: Deletes questions.
- `duplicateQuestionAction(id)`: Duplicates questions.
- `getAdminCategoriesAction()`: Returns list of categories.
- `saveCategoryAction(data)`: Creates or modifies categories.
- `deleteCategoryAction(id)`: Deletes categories.
- `sendBroadcastNotificationAction(title, message, targetEmail)`: Sends system notification alerts.
- `getNotificationsAction()`: Fetches global broadcasts and user-specific notifications.
- `markNotificationAsReadAction(id)`: Marks notifications as read.
- `globalSearchAction(query)`: Multi-collection regex database search.

---

## 15. Notification System

```text
[ Admin UI Dashboard ] ──(Broadcast Action)──▶ [ notification_logs ]
                                                       │
                                                 (Reads Alert)
                                                       ▼
                                            [ Candidate Navbar Bell ]
```

### Architecture
- Notifications are stored in `notification_logs`.
- System features a bell notification dropdown icon in the top right navbar.
- The database is polled every 60 seconds to fetch new notifications.
- Users can dismiss notifications, marking them as read.

### Alert Target Scopes
- **Broadcast Alert:** Field `targetEmail` is set to `"all"`. Visible to all registered users.
- **Candidate Target Alert:** Field `targetEmail` matches the user's logged-in email. Visible only to that user.

---

## 16. Tracking & Analytics Telemetry

Telemetry events are logged in the `activity_logs` collection:

- **Category Clicked:** Tracks category link selections. Includes the category name.
- **Search Queries:** Logs search terms. Used to display popular search queries on the admin dashboard.
- **Course Enrolled:** Tracks when candidates enroll in certifications. Includes the assessment slug.
- **Authentication Actions:** Logs login, registration, and logout timestamps.
- **Assessment Violations:** Logs context-switching security violations, saving coordinates and warning details.

---

## 17. Security Specifications

- **Anti-Copy Protection:** Prevents copying, cutting, pasting, and right-clicks using React DOM client event overrides.
- **Proctoring Exit Bounds:** Tab changes or exiting fullscreen triggers a visibility penalty. Progress is saved, the session is locked, and the user is redirected to the overview page.
- **Secure Server Actions:** Every admin action calls `checkAdminSession()`, checking role parameters before executing database queries.
- **Environment Separation:** Hardcoded passwords and API keys are stored in server-side `.env.local` files, kept out of client-side bundles.
- **Edge Deployment Middleware:** Edge runtime-compatible session checks prevent unauthorized access to `/dashboard`, `/assessment`, and `/admin`.

---

## 18. Performance Optimization

- **Dynamic Bundle Splitting:** heavy export packages like `html2canvas` are dynamically imported when needed, keeping initial page load fast.
- **Image Optimization:** Dynamic layouts use Next.js `next/image` to scale logo files, preventing layout shifts.
- **Shimmer UI Skeletal Loaders:** Catalog and dashboard screens display grey skeleton frames while loading database queries, reducing layout shifts.
- **Connection Pooling:** Server Actions share a single cached connection client for MongoDB queries, reducing connection overhead.
- **Systematic Font Preloading:** Layout setups load Google Font modules directly, avoiding CSS import delays.

---

## 19. UX Decisions

- **Why a Bento Grid?** A bento grid consolidates stats, streaks, quest trackers, and search widgets on a single screen without overwhelming the user.
- **Why Locked Fullscreen Proctoring?** Strict proctoring rules maintain certificate integrity. Fullscreen layouts prevent candidates from having other windows visible.
- **Why a Cursive Signature on Certificates?** A stylized cursive signature (*"Shashank Gupta"*) and digital signature hashes replicate the feel of physical certificates.
- **Why Profile Completion Alerts?** Profile completion alerts encourage candidates to complete setup fields (e.g. usernames, display names, social links), ensuring accurate certificate information.

---

## 20. Hidden Features

- **Dev Seeding Overrides:** The database connection helper (`connectToDatabase`) is configured to run `seedDatabase(db)` on every connection. In development mode, this drops and reseeds collections.
- **Hardcoded Admin Credentials:** If the logging-in email and password match `ADMIN_EMAIL` and `ADMIN_PASSWORD` env parameters, the user is logged in as `admin`.
- **System Reserved Email Matching:** The registration function blocks users from signing up using the administrative override email.
- **Dicebear Fallback Avatar Engine:** If custom avatars are missing, the system uses initials to generate a fallback SVG: `https://api.dicebear.com/7.x/initials/svg?seed=${name}`.

---

## 21. Planned Features & Roadmap

### Version 1.1: Verification Enhancements
- **LinkedIn Direct Add:** One-click integration button to add certificates to LinkedIn profiles.
- **Certificate Verification Badges:** Verification badge widgets for portfolio sites.
- **Social Sharing Integration:** Twitter and LinkedIn pre-formatted share posts.

### Version 1.2: Interactive Proctoring
- **Dynamic Coding Interface:** Interactive coding interface with Monaco Editor support.
- **Multiple Test Sections:** Support for multiple test sections within a single assessment.
- **Plagiarism Checker:** Basic code structure comparison checks.

### Version 2.0: AI Grading & Team Portal
- **AI-Graded Written Answers:** Integrates LLM analysis for long-form answers.
- **Bulk Candidate Invites:** Invite multiple candidates to assessments via email.
- **Candidate Reports:** Analytics report summaries of candidate performance.

### Version 3.0: Enterprise Integrations
- **Webhooks:** Automated webhook alerts for test completions.
- **Custom Assessments:** Create custom team evaluations.
- **ATS Integrations:** Connect with Applicant Tracking Systems.

---

## 22. UI/UX Improvement Ideas

### Onboarding & Authentication
1. **Interactive Mascot Greet:** A mascot character (e.g. a lab scientist) that guides users through registration.
2. **Visual Password Strength Meter:** Graphic indicator of password complexity.
3. **SSO Authentication Options:** One-click sign-in options for GitHub and Google.
4. **Interactive Walkthroughs:** Overlay guides highlighting key features for new users.
5. **Dynamic Welcome Screens:** Personalized welcome screens on first login.
6. **Animated Loading Transitions:** Smooth fade-ins when logging in.
7. **Profile Creation Progress Tracker:** visual stepper for profile setup.
8. **Direct Username Checking:** Real-time availability checks for usernames.
9. **Interactive Term Agreements:** Interactive checklists for rules and terms.
10. **Custom Welcome Messages:** Personalized welcome banners based on candidate registration paths.

### Micro-Interactions
11. **Button Click Elastic Scale:** Subtle bounce animations on button clicks.
12. **Custom Scrollbar Styling:** Smooth, rounded scrollbars that shift colors on hover.
13. **Vibrant Border Glows:** Glowing accents around inputs on focus.
14. **Hover Tooltip Details:** Informative tooltips on stats hover.
15. **Success Icon Animation:** Morphing success checkmark animations.
16. **Smooth Theme Toggles:** Slide animations when toggling dark/light themes.
17. **Dynamic Heartbeat Elements:** Interactive heartbeat animations on dashboard notifications.
18. **Dropdown Menu Transitions:** Fluid slide-downs for navigation menus.
19. **Progress Ring Animations:** Circular SVG progress indicators.
20. **Interactive Copy Feedback:** Copy buttons change icons when clicked.

### Dashboard & Bento Layout
21. **Draggable Bento Widgets:** Custom bento layouts via drag-and-drop.
22. **Collapse Menu Sidebars:** Toggle sidebars to maximize screen space.
23. **Interactive Quest Trackers:** Click quest boxes to reveal milestone goals.
24. **Interactive Graph Tooltips:** Hover graphs to view score and XP trends.
25. **Dynamic Streak Animations:** Bouncing flame particles on active streak milestones.
26. **Quick Actions Hub:** Overlay menus for starting tests, verifying IDs, or viewing settings.
27. **XP Level Up Animations:** Confetti particles on leveling up.
28. **Dynamic Recommendations Carousel:** Swipe recommendations list.
29. **Real-time Rank Updates:** Rank updates animate when database metrics change.
30. **Interactive Notification Previews:** Hover notifications to view quick details.

### Test Catalog
31. **Interactive Catalog Cards:** Hover cards to reveal brief summaries of evaluations.
32. **Catalog Filters Menu:** Sidebar filter configurations.
33. **Quick-View Modals:** Modals to preview details without leaving page layouts.
34. **Interactive Skill Tags:** Click skill tags to filter catalog lists.
35. **Catalog Pagination Controls:** Page controllers for large catalogs.
36. **Assessment Popularity Badges:** Trending tag badges on popular exams.
37. **Catalog Shimmer Indicators:** High-fidelity skeletal loaders.
38. **Enrollment Confirm Animations:** Confetti effects on enrollment.
39. **Resume Test Indicators:** Prominent indicators on active, incomplete tests.
40. **Bookmark Assessments:** Save tests to a favorites list.

### Proctoring Environment
41. **Fullscreen Transition Steppers:** Multi-step checklist guides before entering proctored environments.
42. **Circular Countdown Timers:** Radial progress bars showing time left.
43. **Flagged Questions Sidebar:** Sidebar listing flagged items.
44. **Split-Screen Layouts:** Multi-column view showing prompts, inputs, and helpers.
45. **Auto-Save Status Animations:** Auto-save indicator glows green on database saves.
46. **Interactive Navigation Grids:** Color-coded grids showing active, flagged, and skipped items.
47. **Low-Time Alerts:** Glowing alerts when timers turn red.
48. **Interactive Section Dividers:** Section transition modals.
49. **Answer Option Highlight Transitions:** Hover animations on options.
50. **Auto-Save Heartbeat Sound Alerts:** Subtle audio clicks on auto-save (toggleable).

### Written Evaluations
51. **Textarea Word Counter:** Word count trackers.
52. **Syntax Highlighting Textareas:** Rich text formatting for code snippets.
53. **Text Formatting Toolbars:** Toolbars for headers, bullet lists, and code blocks.
54. **AI Help Hints:** Tooltips showing prompt guidelines.
55. **Writing Progress Goals:** Progress bars showing length progress.
56. **Keyword Match Indicators:** Real-time feedback for matched keywords.
57. **Draft Recovery Dialogs:** Restore draft alerts if window crashes.
58. **Interactive Question Code Previews:** Inline mock code displays.
59. **Written Prompt Expanders:** Fullscreen view options for text areas.
60. **Inline Spelling Highlights:** Visual alerts on spelling checks.

### Certificate Viewer
61. **Interactive Landscape Views:** Landscape certificate rotation on page load.
62. **Social Share Overlays:** Direct share buttons for LinkedIn, Twitter, and Facebook.
63. **Verification Badges:** Widget code blocks for external portfolios.
64. **Certificate Theme Options:** Choose design themes (e.g. orange, dark, classic).
65. **Digital Signature Hover Details:** Hover signatures to reveal hash parameters.
66. **Direct PDF Printers:** Instant PDF generator triggers.
67. **Custom Frames Preview:** Mockup frames showing certificate previews.
68. **High-Res Zoom Options:** Interactive zoom controls.
69. **Detailed Grade Breakdowns:** Tooltips showing score metrics.
70. **Candidate Portrait Overlays:** Optional avatar inserts.

### Verification Page
71. **Verify Stepper Guides:** Guide showing users how to locate certificate IDs.
72. **Quick Verification Modals:** In-page popup search inputs.
73. **Framer Motion Success Animations:** Bouncing lock seals on valid certificate checks.
74. **Failed Verification Helpers:** Troubleshooting tips on search failures.
75. **Instant PDF Exports:** Download certificate PDFs directly from verification.
76. **Public Verification Badges:** Shareable verification badge links.
77. **Public Profile Links:** Link directly to candidate profile cards.
78. **Detailed Score Overviews:** Displays section performance graphs.
79. **Search History Lists:** Lists recently verified IDs.
80. **Verification QR Scanners:** Access device cameras to scan certificate QR codes.

### Leaderboard Portal
81. **Top 3 Highlight Pedestals:** 3D styled pedestals for top performers.
82. **Relative Rank Positioning:** Shows the user's position relative to nearest competitors.
83. **Season Period Countdown:** Timers showing active ranking periods.
84. **Interactive Competitor Profiles:** Click profiles to view public achievements.
85. **Leaderboard Filtering:** Filter rankings by domain, region, or college.
86. **Streak Challenge Highlighting:** Highlights candidates with active login streaks.
87. **Dynamic Rank Shift Indicators:** Visual indicators showing rank changes (+/-).
88. **Leaderboard Rewards Previews:** Shows trophy details.
89. **XP Milestones Map:** Visual timeline map of milestones.
90. **Interactive Arena Chat Modals:** Safe, mock-interactive chat dialogs (toggleable).

### Admin Controls
91. **Terminal Command Prompts:** Command-line interfaces for database operations.
92. **Draggable Questions Bank:** Reorder exam formats via drag-and-drop.
93. **Logs Live Stream Toggle:** Real-time log feeds.
94. **Assessment Config Overlays:** Interactive sliders for duration, passing score, and limits.
95. **Question Bank Bulk Actions:** Select multiple items for mass edits or deletions.
96. **System Alerts Sender Hub:** Configurator showing target lists and previews.
97. **Interactive Schema Aggregators:** Schema view diagrams showing database relationships.
98. **Category Color Choosers:** Dynamic theme color pickers.
99. **Admin Panel Sidebar Pinning:** Pin menus to maximize desktop workspace.
100. **Audit Log Export Controls:** Export logs to CSV or JSON formats.

---

## 23. Missing Features & Fixes

```text
CRITICAL
 └── Fix Database Seeding Issue (seedDatabase runs on every connectToDatabase, dropping collections)

HIGH
 ├── Real Mail Server Integration (Password resets, cert notifications)
 └── Image Verification Storage (ImageKit setup for custom candidate avatars)

MEDIUM
 ├── Rate Limiting Middleware (Protect authentication and API routes)
 └── ATS Export Tool (Generate candidate profile summaries as JSON)

LOW
 └── System-wide Dark Mode Toggle (Enable true dark theme configs)
```

### Critical Priority
- **Database Seeding Configuration:** Move `seedDatabase(db)` out of `connectToDatabase()`. Running it on every query drops database collections, causing data loss and performance issues in production.

### High Priority
- **Email Server Integration:** Connect a mail service provider (e.g. Resend, SendGrid) to send password reset links and certificate notification emails.
- **Image Upload Integration:** Set up ImageKit or AWS S3 to support user profile image uploads, replacing the current Dicebear SVG defaults.

### Medium Priority
- **Rate-Limiting Middleware:** Add rate-limiting handlers to protect authentication routes (`/login`, `/register`) and search APIs from denial-of-service attempts.
- **ATS Export Integrations:** Add tools to download candidate profiles as structured PDFs or JSON summaries.

### Low Priority
- **System-Wide Dark Mode:** Add a true dark theme config toggle to replace the current default light mode base styles.

---

## 24. Production Readiness Audit

### 1. Database Operations & Seeding
> [!CAUTION]
> **Critical Issue:** In `src/lib/db.ts`, `seedDatabase(db)` runs on every invocation of `connectToDatabase()`.
> In production, this drops the `categories`, `assessments`, and `questions` collections on every request.
> 
> *Resolution:* Separate seeding logic into a standalone database script (`scripts/seed.ts`).

### 2. Authentication & JWT Security
- **Security Check:** Middleware checks and decrypts cookies using standard parameters.
- **Vulnerability:** JWT secret falls back to `"yuktilabs-dev-only-secret-do-not-use-in-prod"` if missing. Production deployments must crash if env keys are unset.
- **Settings update checks:** The profile settings editor (`src/components/SettingsContainer.tsx`) allows password updates without verifying current credentials.

### 3. Error Handling
- **Audit:** Next.js error layouts (`global-error.tsx`, `error.tsx`) catch layout failures.
- **Improvement:** Written evaluation checks require validation tests to handle unexpected null strings.

### 4. Telemetry Tracking
- **Audit:** Activity log captures clicks and searches.
- **Improvement:** Implement batch writes for telemetry events to reduce database connection overhead.

### 5. SEO & Accessibility
- **Audit:** Title and meta descriptions are set. Page headings (`h1`) are semantically structured.
- **Improvement:** Add `alt` attributes to image layouts and `aria-label` labels to controls.

---

## 25. Launch Checklist

### 1. Database Setup
- [ ] Deploy MongoDB Atlas production cluster.
- [ ] Configure database users and restrict IP access.
- [ ] Create indexes for `users.email`, `attempts.userId`, and `certificates.certificateNumber`.
- [ ] Move seeding commands to a standalone deploy script.

### 2. Environment Variables
- [ ] Set `MONGODB_URI` to production connection string.
- [ ] Set `JWT_SECRET` to a cryptographically secure key.
- [ ] Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` production credentials.
- [ ] Define `NEXT_PUBLIC_APP_URL` matching the target domain.

### 3. File & Media Storage
- [ ] Connect ImageKit or AWS S3 buckets.
- [ ] Set credentials and update dynamic load paths.

### 4. Domain & Security Settings
- [ ] Point custom domains and configure SSL certificates.
- [ ] Verify HTTP Security Headers (CSP, Strict-Transport-Security).
- [ ] Test authentication middleware redirects.

### 5. Testing & Monitoring
- [ ] Run full build (`npm run build`) to check for errors.
- [ ] Test the proctoring engine across major browsers (Chrome, Safari, Firefox).
- [ ] Set up error monitoring tools (e.g. Sentry).
- [ ] Configure database backups and uptime alerts.

---

## 26. Future AI Coding Instructions

For future AI sessions:

### Architecture Principles
1. **Server Actions First:** Keep all backend logic inside Next.js Server Actions (`src/app/actions/*`). Avoid creating standalone REST route endpoints unless explicitly requested.
2. **Native MongoDB Operations:** Do not import Mongoose or Prisma ORMs. Use native MongoDB driver queries via `connectToDatabase()`.
3. **Edge-Compatible Middleware:** Do not use `jsonwebtoken` inside `middleware.ts`. Use `jose` for session validation to remain Edge-runtime compatible.

### Coding Style & TypeScript Strictness
1. **Enforce Absolute Types:** Avoid using `any` interfaces. Document types for API responses, attempt logs, and form fields.
2. **Explicit Error Handling:** Wrap database queries in `try-catch` blocks and return clear user-facing errors (`{ error: "Error message" }`).
3. **Consolidate Code Files:** Keep core features unified. Avoid creating redundant helper files.

### Styling & Component Guidelines
1. **Use Tailwind CSS v4 Theme Colors:** Use semantic CSS colors (`color-accent`, `color-surface`, `color-border-dark`) instead of ad-hoc Tailwind values.
2. **Reusable UI Components:** Extend existing design files (e.g. `CustomSelect.tsx`, `SettingsContainer.tsx`) instead of creating duplicate widgets.
3. **Proctor Security Checks:** Do not remove context menu, copy/paste, fullscreen, or visibility checks from the proctoring environment.

---

## 27. Development Rules

- **Never Break Proctoring:** Do not modify browser event listeners (contextmenu, copy, cut, paste, visibilitychange, fullscreenchange) in the proctoring environment.
- **Maintain Design Theme:** Keep background layers light mode, use orange accents, and apply precise borders.
- **No Duplicate Components:** Reuse existing components (`Navbar`, `Footer`, `AssessmentsGrid`, `CertificateActions`) instead of creating duplicates.
- **Ensure TypeScript Strictness:** Verify types and prevent compiler warning flags.
- **Prevent Database Resets:** Do not run drop commands inside application runtime connections.

---

## 28. Final Summary

YuktiLabs is a Next.js 16 Web Application that evaluates and certifies developer skills. 

1. **Dashboard Portal:** Track levels, XP points, daily login streaks, quest points, and recommendations.
2. **Assessment Arena:** Proctoring safeguards track candidate activity. If a candidate leaves fullscreen or switches tabs, the system increments warnings, saves progress, and exits the exam.
3. **Grading & Certification:** Correct answers are computed using key search comparisons. Passing scores (>=70%) generate a unique certificate with a sha256 digital signature.
4. **Administrative Console:** Manage database items, track telemetry logs, and broadcast notifications.
5. **Session Management:** Cookies parse sessions through edge middleware configurations, verifying credentials without latency.

---
*End of PROJECT_CONTEXT.md*
