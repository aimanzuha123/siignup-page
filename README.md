# Extroverts — Signup Wizard Replication

A frontend-only, high-fidelity replication of the signup experience from the
reference Android app **Extroverts – Party•Hangout•Vibe** (`com.pro.nubpack`)
— *"Random people. Real parties."*

Built with **React + Vite**, plain CSS (no UI framework), and **Poppins**.
No backend. All auth/OTP/submission is simulated on the frontend.

## Flow

```
Landing → Terms & Conditions → Email → OTP Verification → 4-Step Wizard → Success
                                   -> "Log in" skips Terms + Wizard (simulated sign-in)
```

## Run it

```bash
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`).

Production build:
```bash
npm run build
npm run preview
```

## Demo credentials

- **Email:** any syntactically valid email, e.g. `you@example.com`
- **OTP code:** `123456` (defined in `src/utils/mockApi.js` as `DEMO_OTP` — change it in one place)
- Entering any other 6-digit code triggers the "Invalid verification code" error state.

## Landing page — 3 design variants

The landing page currently ships with **3 full alternate designs** and a small
floating pill switcher (top of the screen) so you can compare them live:

1. **Vibrant Hero** — the split hero/sheet layout with gradient blobs, a
   floating event-card mockup, testimonial, and stats.
2. **Editorial** — a calmer, typography-led design: light background, a phone
   mockup showing a live event feed, a "trending in [city]" chip row.
3. **Bento Grid** — a colorful modern bento-style product page: a grid of
   feature tiles, stat tiles, an event card, and a testimonial, closing with
   a full-width CTA band.

Once you settle on a favorite, say the word and I'll make it the permanent
default and remove the switcher + unused variants. Source lives in
`src/components/landing-variants/` (`LandingHero`, `LandingEditorial`,
`LandingBento`); the switcher itself is `src/components/LandingPage.jsx`.

## Project structure

```
src/
├── components/
│   ├── LandingPage.jsx / .css      (hero, marquee, card-stack mockup, count-up stats)
│   ├── EventCardStack.jsx / .css   (floating glass event-card mockup, tilt-on-hover)
│   ├── icons.jsx                   (dependency-free inline SVG icon set — no emoji)
│   ├── TermsPage.jsx / .css
│   ├── EmailVerification.jsx      (+ AuthScreens.css, shared with OTP screen)
│   ├── OTPVerification.jsx / .css
│   ├── SignupWizard.jsx / .css     <- owns wizard state, delegates to:
│   │   └── wizard/
│   │       ├── StepAboutYou.jsx    (name, age, pronouns)
│   │       ├── StepLocation.jsx    (state -> city, dependent dropdowns)
│   │       ├── StepVibe.jsx / .css (college dropdown + interest chips)
│   │       └── StepFinal.jsx / .css (bio, Instagram, review card)
│   ├── ProgressIndicator.jsx / .css
│   ├── ScreenHeader.jsx / .css     (shared back button + title bar)
│   ├── Input.jsx, Select.jsx, FormControls.css
│   ├── Button.jsx / .css           (also serves as the "LoadingButton" — loading state is a prop)
│   ├── Toast.jsx / .css
│   └── SuccessScreen.jsx / .css
├── context/
│   └── ToastContext.jsx            (useToast() hook — call showToast(msg) anywhere)
├── hooks/
│   ├── useCountUp.js               (animated number count-up, respects reduced-motion)
│   ├── useTilt.js                  (pointer-following 3D card tilt, hover-capable devices only)
│   └── useParallax.js              (subtle cursor-parallax for hero background blobs)
├── data/
│   ├── locations.js                (State -> City -> College mock data)
│   └── interests.js                (interest chip options)
├── utils/
│   ├── validation.js               (all field validators, pure functions)
│   └── mockApi.js                  (simulated network calls: verifyEmail, verifyOtp,
│                                     submitStep, completeProfile, resendOtp)
├── App.jsx                         (screen state machine)
├── main.jsx
└── index.css                       (design tokens + global resets)
```

## Implemented validations

- **Email:** required, trimmed, format-checked, rejects whitespace-only, max length
- **OTP:** required, must be 6 digits, numeric-only, wrong code shows a clear error
  and clears the boxes for retry
- **Full name:** required, trimmed, 2–40 chars, letters/spaces/apostrophes/hyphens only
- **Age:** required, digits only (non-numeric/decimal input is blocked at the keystroke
  level too), must be >= 18, rejects unrealistic values (> 100)
- **Pronouns / State / City / College:** required select validation
- **Interests:** must pick 1–5; selecting a 6th is prevented rather than just flagged as an error
- **Bio:** required, trimmed, <= 220 chars with live counter
- **Instagram handle:** optional, but format- and length-checked if provided
- **Terms acceptance:** Continue is blocked with an explicit message until the checkbox is checked
- All errors render inline, directly under the relevant field, and only appear after
  the field has been touched (blur) or the form has been submitted — never before
  the user has interacted with it

## Visual / interaction design

- Custom inline SVG icon set (`icons.jsx`) instead of emoji characters — emoji glyph
  support varies wildly by OS/browser and can render as blank "tofu" boxes; SVG
  always renders identically everywhere
- A floating "glass" event-card mockup (`EventCardStack.jsx`) stands in for real
  product screenshots on the landing page — a fanned 3-card stack on desktop,
  a single peeking card on mobile — with avatar stacks, a trending badge, and a
  star rating
- The desktop landing page is a genuine two-pane layout (hero + content pane)
  rather than a hero with a mostly-empty right column
- Animated count-up stats, a marquee of interest tags (pauses on hover), a
  pointer-following 3D tilt on the hero product card, subtle cursor-parallax on
  the background blobs, and a shine-sweep on the primary CTA button — all pure
  CSS/JS, no animation library, and all respect `prefers-reduced-motion`

## UX improvements over a literal 1:1 clone

- Segmented 6-box OTP input (auto-advance, backspace-to-previous, arrow-key navigation,
  full-code paste support) instead of a single plain text field
- Live countdown before "Resend code" becomes available, so it can't be spammed
- Buttons disable and show a spinner + contextual label ("Verifying…", "Sending code…")
  during every simulated request, and always recover instead of hanging
- A duplicate-submission guard (`submittingRef`) prevents double-fires from fast double-taps
- Cross-field dependency is enforced, not just decorative: changing State immediately
  clears City and College so a stale selection can never be submitted
- A running review card on the final wizard step lets the user sanity-check everything
  before the final "Complete Profile" submit
- Global toast system for simulated failures, wired for one-line use anywhere
  (`showToast("message")`) via `useToast()`
- Full keyboard/focus support, `aria-live` error announcements, and no reliance on
  color alone (icons + text pair with every error state)
- Responsive from ~320px phones through desktop, including a two-pane layout on
  wide viewports for the landing page

## Assumptions (reference app details unavailable in this environment)

The reference app's Play Store listing was reachable and confirmed the app's real
name (**Extroverts – Party•Hangout•Vibe**), tagline (**"Random people. Real
parties."**), and concept (discovering real-world events/meetups). Its actual
in-app screenshots could not be rendered through the tools available here, so the
following were designed rather than copied pixel-for-pixel, and are isolated to
make them easy to swap out:

- **Exact color palette / typography scale** — a cohesive purple-to-pink-to-orange
  "party" gradient system was designed to match the confirmed brand identity
  (tokens live in `src/index.css`, easy to retint).
- **Exact copy/microcopy** on every screen (headings, button labels, Terms text)
  — written to match the app's confirmed tone and purpose. Terms & Conditions
  body copy in particular is representative placeholder content
  (`src/components/TermsPage.jsx`), clearly commented as such.
- **Exact wizard field set** — the assessment's suggested fields (name, age,
  pronouns, state, city, college) were kept and extended with interests/bio/
  Instagram to match a social-events app's natural onboarding, since the
  reference app's real field list wasn't retrievable. Field set lives entirely
  in `SignupWizard.jsx`'s `INITIAL_FORM_DATA` and each step component, so it's
  straightforward to add/remove/relabel fields.
- **State -> City -> College data** is local mock data (`src/data/locations.js`),
  not real directory data.
- **Product preview imagery** — since real app screenshots weren't available,
  the landing page uses a designed "glass card" event mockup instead of actual
  screenshots; swap `EventCardStack.jsx` for real screenshots if you have them.
