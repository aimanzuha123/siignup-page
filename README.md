# 🎉 Extroverts — Signup Wizard Replication

> **Random people. Real parties.**
> A modern, responsive frontend replication of the **Extroverts – Party•Hangout•Vibe** signup experience, built with React and Vite.

---

## ✨ Overview

**Extroverts** is a frontend-only signup experience designed around discovering local events, meeting new people, and making real-world plans.

This project recreates the complete onboarding journey:

```text
Landing Page
     ↓
Terms & Conditions
     ↓
Email Verification
     ↓
OTP Verification
     ↓
4-Step Signup Wizard
     ↓
Profile Completion
     ↓
Success 🎉
```

> 🔐 No backend is required. Authentication, OTP verification, and form submission are simulated entirely on the frontend.

---

## 🚀 Tech Stack

| Technology           | Purpose                     |
| -------------------- | --------------------------- |
| ⚛️ React             | UI development              |
| ⚡ Vite               | Development & build tooling |
| 🎨 CSS               | Custom responsive styling   |
| 🔤 Poppins           | Typography                  |
| 🧩 SVG Icons         | Consistent iconography      |
| 📱 Responsive Design | Mobile, tablet & desktop    |

---

## 🎨 Design Highlights

The landing page uses a vibrant **party-inspired visual system** with:

* 🌈 Purple → pink → orange gradients
* ✨ Glassmorphism event cards
* 🎭 Floating UI elements
* 💫 Smooth micro-interactions
* 📊 Animated statistics
* 🏷️ Interest-tag marquee
* 🖱️ Interactive 3D card tilt
* 🌊 Cursor-based parallax effects
* ✨ CTA shine animation
* 📱 Fully responsive layouts

The design is intentionally more than a simple 1:1 clone, while preserving the core purpose and onboarding flow.

---

## 🧭 Signup Flow

### 01 — Landing

Users are introduced to the Extroverts experience and can choose between:

**Get Started** or **Log in**

### 02 — Terms & Conditions

Users must accept the terms before continuing.

### 03 — Email Verification

Users enter a valid email address.

### 04 — OTP Verification

A six-digit OTP is entered using a segmented input:

```text
[ 1 ][ 2 ][ 3 ][ 4 ][ 5 ][ 6 ]
```

The demo OTP is:

```text
123456
```

### 05 — About You

Users provide:

* Full name
* Age
* Pronouns

### 06 — Location

Users select:

```text
State → City → College
```

Changing the state automatically clears dependent selections.

### 07 — Your Vibe

Users select their college and interests.

Users can select **1–5 interests**.

### 08 — Final Step

Users provide:

* Bio
* Instagram handle (optional)

A review card lets users verify their information before submission.

### 09 — Success

After successful completion, users see the final success screen.

---

## 🛡️ Validation

The application includes comprehensive frontend validation.

### Email

* Required
* Trimmed
* Format validated
* Whitespace-only input rejected
* Maximum length enforced

### OTP

* Exactly 6 digits
* Numeric-only
* Invalid codes display an error
* Incorrect input is cleared for retry
* Paste support
* Automatic focus movement
* Backspace navigation

### Personal Details

* Name: 2–40 characters
* Letters, spaces, apostrophes and hyphens supported
* Age: 18–100
* Pronouns required

### Location

* State required
* City required
* College required

### Interests

* Minimum: 1
* Maximum: 5
* Sixth selection is prevented

### Bio

* Required
* Maximum 220 characters
* Live character counter

### Instagram

Optional, but validated when provided.

---

## 🧠 UX Features

This project includes several interaction improvements:

* ⚡ Loading states for simulated requests
* 🔒 Duplicate submission protection
* 🔄 OTP resend countdown
* ⌨️ Full keyboard navigation
* 📋 OTP paste support
* 🔙 Backspace-to-previous OTP navigation
* 🧭 Dependent dropdown handling
* 📝 Final review card
* 🔔 Global toast notifications
* ♿ Accessible error announcements
* 🎯 Focus management
* 🌙 `prefers-reduced-motion` support

---

## 📂 Project Structure

```text
src/
├── components/
│   ├── LandingPage.jsx
│   ├── LandingPage.css
│   ├── EventCardStack.jsx
│   ├── EventCardStack.css
│   ├── TermsPage.jsx
│   ├── EmailVerification.jsx
│   ├── OTPVerification.jsx
│   ├── SignupWizard.jsx
│   ├── ProgressIndicator.jsx
│   ├── ScreenHeader.jsx
│   ├── Input.jsx
│   ├── Select.jsx
│   ├── Button.jsx
│   ├── Toast.jsx
│   ├── SuccessScreen.jsx
│   └── wizard/
│       ├── StepAboutYou.jsx
│       ├── StepLocation.jsx
│       ├── StepVibe.jsx
│       └── StepFinal.jsx
│
├── context/
│   └── ToastContext.jsx
│
├── hooks/
│   ├── useCountUp.js
│   ├── useTilt.js
│   └── useParallax.js
│
├── data/
│   ├── locations.js
│   └── interests.js
│
├── utils/
│   ├── validation.js
│   └── mockApi.js
│
├── App.jsx
├── main.jsx
└── index.css
```

---

## 🛠️ Getting Started

### Clone the repository

```bash
git clone https://github.com/aimanzuha123/siignup-page.git
```

### Navigate into the project

```bash
cd siignup-page
```

### Install dependencies

```bash
npm install
```

### Start development server

```bash
npm run dev
```

Then open the local URL shown in your terminal, typically:

```text
http://localhost:5173
```

---

## 📦 Production Build

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

---

## 🔑 Demo Credentials

You can use any syntactically valid email address.

Example:

```text
you@example.com
```

### Demo OTP

```text
123456
```

The OTP is defined in:

```text
src/utils/mockApi.js
```

You can change the demo OTP in one place.

---

## 📱 Responsive Design

The interface is designed to work across:

```text
📱 Mobile
   ↓
📲 Tablet
   ↓
💻 Desktop
   ↓
🖥️ Large Screens
```

Special attention is given to:

* Small mobile screens
* Touch targets
* Responsive typography
* Form usability
* Horizontal overflow prevention
* Desktop two-pane layouts
* Mobile-friendly wizard navigation

---

## 🎯 Project Goals

This project focuses on:

> **High-fidelity UI + Strong UX + Responsive Design + Clean React Architecture**

The goal is not only to reproduce the signup flow, but also to make the experience feel polished, modern, accessible, and enjoyable.

---

## ⚠️ Important Note

The reference application's complete in-app screenshots and internal signup implementation were not available.

Therefore, some elements were designed based on the publicly confirmed concept and branding rather than copied directly.

These include:

* Color palette
* Typography scale
* Microcopy
* Wizard field structure
* Location/college mock data
* Event-card visualizations
* Terms & Conditions content

These areas are intentionally isolated in the codebase so they can be replaced easily when exact reference assets or data become available.

---

## 👨‍💻 Author

**Aiman Zuha**

Frontend project built using:

**React + Vite + CSS**

---

<div align="center">

### 🎉 Meet people. Make plans. Live more.

**Extroverts — Random people. Real parties.**

</div>

