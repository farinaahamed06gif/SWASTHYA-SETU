# SWASTHYA SETU

A responsive, mobile-first full-stack small-town healthcare web application tailored for residents of **Chakpachuria, West Bengal** and nearby block/sub-divisional healthcare facilities.

## Features
- **Authentication:** `Log In` / `Sign Up` segmented flow, password visibility toggle, `Forgot Password?`, and `Login with OTP` (demo code: `1234`).
- **Patient Registration & Medical Records:** Blood group chips, `Detect Location` defaulting to `Chakpachuria, West Bengal`, selectable medical conditions + custom symptoms, allergies, current medications, emergency contact, and report/prescription file upload with preview.
- **Small-Town Hospital Directory & Details:** Searchable, filterable directory of 8 facilities around Chakpachuria (`0.9 km` to `17.2 km`) with reception & counsellor numbers, working hours, accepted government schemes, and direct call/booking actions.
- **Appointment Booking & Automated Medical Record Dispatch:** Books appointments into the `Bookings` tab and automatically compiles a Patient Medical Record Data Sheet dispatched to Hospital WhatsApp (`wa.me`) and Reception Email (`mailto:`), with Copy, Download, and Print support.
- **AI Health Assistant:** Non-diagnostic condition-to-hospital matcher that recommends nearby small-town facilities based on symptoms or saved medical conditions.
- **Government Healthcare Schemes Notification Center:** Unread/read tracking for Swasthya Sathi, Janani Suraksha & Matri Ma, Free Essential Medicines & Diagnostics, Rural NCD Care, and Chokher Alo Eye Care.

## Getting Started

```bash
npm install
npm run build
npm start
```

Open `https://swasthya-setu-app-xi.vercel.app` in your browser.
