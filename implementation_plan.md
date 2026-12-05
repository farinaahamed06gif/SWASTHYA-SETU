# SWASTHYA SETU — Implementation Plan & Task List

## 1. Overview
**Swasthya Setu** is a responsive, mobile-first full-stack healthcare web application tailored for residents of **Chakpachuria, West Bengal** and nearby block/sub-divisional healthcare facilities. It preserves the crisp clinical palette, card hierarchy, and 6-screen user journey from the reference designs while localizing all facilities, distances, contacts, AI hospital matching, and government healthcare scheme notifications to small-town care.

## 2. Visual Design System
- **Palette:**
  - App Background: `#F4F7FA`
  - Card Surface: `#FFFFFF` (rounded `20px–24px`, soft elevation shadow)
  - Primary Clinical Blue: `#1967D2` (hover `#1557B0`, soft sky-blue badge `#D8EAFD`)
  - Mint / Sage Green Accent: `#B8E8C8` (text `#14532D` / `#2E7D32`) for distance pills, positive actions, and scheme badges
  - Text: `#0F172A` primary, `#475569` secondary, `#64748B` muted
- **Brand Logo:** Custom SVG combining the blue medical cross, green location pin, and blue ECG heartbeat line inside a rounded-square badge with soft sky-blue border.
- **Navigation:** Persistent 4-tab bottom bar (`Home`, `Bookings`, `Hospitals`, `Profile`) + top bar quick access to **Scheme Notifications** (bell with unread count) and **AI Health Assistant**.

## 3. Architecture & Tech Stack
- **Frontend:** React 19 + Vite, modular screens & components, custom responsive CSS (`#F4F7FA` clinical styling + print stylesheet for medical record sheets), full `localStorage` persistence.
- **Backend:** Node.js + Express REST API (`server/index.js`) with JSON file storage (`server/data/db.json`) for patients, bookings, medical record dispatches, and scheme notification read state, plus API endpoints for hospitals, schemes, and AI condition-to-hospital matching.

## 4. Built-In Small-Town Dataset (Chakpachuria, West Bengal)
1. **Chakpachuria Rural Health Centre** — `0.9 km` (4 mins drive) — Open 24/7
2. **Anandapur Town General & Maternity Clinic** — `1.8 km` (8 mins drive) — 07:00 AM – 10:00 PM
3. **Gramin Arogya Diagnostic & Polyclinic** — `2.6 km` (10 mins drive) — 07:30 AM – 09:00 PM
4. **Kalyan Block Primary Health Unit** — `4.2 km` (14 mins drive) — Open 24/7
5. **Maa Sharda Charitable Nursing Home** — `6.5 km` (18 mins drive) — Open 24/7
6. **Vivekananda Small-Town Eye & Medicine Care** — `9.8 km` (24 mins drive) — 08:30 AM – 07:30 PM
7. **Sub-Divisional Jan Seva Hospital** — `13.4 km` (30 mins drive) — Open 24/7
8. **Nabajiban Rural Heart & Diabetes Center** — `17.2 km` (36 mins drive) — 08:00 AM – 08:00 PM

## 5. Task List
- [x] Inspect workspace and author `implementation_plan.md`
- [x] Initialize `package.json`, build script, and Express backend (`server/index.js`)
- [x] Create small-town hospital dataset (8 facilities), government schemes dataset, AI matcher service, and persistent store
- [x] Build shared design tokens, SVG Brand Logo, AI Robot Mascot, Hospital Banner art, `localStorage` + API sync utilities
- [x] Implement Screen 1: Authentication (`Log In`, `Sign Up`, `Forgot Password?`, `Login with OTP`)
- [x] Implement Screen 2: Patient Registration & Medical Profile (`Detect Location` -> `"Chakpachuria, West Bengal"`, Blood Group chips, Medical Conditions, Report Upload with preview)
- [x] Implement Home Dashboard + Screen 3: Scrollable Hospital Directory (search, filters, 8 town hospitals) & Hospital Detail View
- [x] Implement Screen 4: Appointment Booking + Automated Medical Record Data Sheet Dispatch (WhatsApp `wa.me` + Reception Email `mailto:` + Copy/Print/Download) + `Bookings` tab
- [x] Implement Screen 5: AI Health Assistant (Robot Mascot, condition-to-hospital matcher, non-diagnostic disclaimer, direct booking links)
- [x] Implement Screen 6: Government Healthcare Schemes Notification Center + `Profile` tab
- [x] Build production bundle and verify backend API + static asset serving
