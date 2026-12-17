<<<<<<< HEAD
# Ledger — React Sign-up Form (React Hook Form + Zod)

A production-style sign-up form built with **React Hook Form** for form
state and a **Zod** schema (discriminated union + `superRefine`) for
validation, including cross-field rules and a conditional section that
changes depending on account type.

**Live demo:** _add your deployed link here_

## Features

- Account type picked via radio cards (**Student** / **Professional**) that
  reveal different required fields
- Email format, password strength rules, confirm-password match, date-of-birth
  16+ age check, and a required terms checkbox
- `onTouched` validation mode, so errors appear as you leave a field, not on
  every keystroke
- Simulated server-side error: submitting `taken@example.com` triggers a
  `setError` on the email field, the same way a real "already registered"
  response from an API would
- Loading state that disables the submit button, a success screen, and a
  full form reset after a successful submission
- Light and dark mode, responsive from 360px phones up to 1440px desktops

## Stack

React, Vite, Tailwind CSS v4 (`@tailwindcss/vite`), `react-hook-form`, `zod`,
`@hookform/resolvers`, `lucide-react`, Inter (Google Fonts).

## Project structure

```
src/
  components/
    Field.jsx            # label + input + error, reusable across every field
    SignupForm.jsx        # form state, validation wiring, conditional sections
  schemas/
    signupSchema.js       # Zod discriminated union + cross-field refinements
  data/
    signupFormData.js     # every label, placeholder and copy string
  App.jsx                 # demo page: brand panel + <SignupForm />
```

## Running it locally

```bash
npm install
npm run dev       # start the dev server
npm run build     # production build to dist/
npm run preview   # preview the production build
```

## Using the component elsewhere

Copy `src/components/Field.jsx`, `src/components/SignupForm.jsx`,
`src/schemas/signupSchema.js` and `src/data/signupFormData.js` into your own
`src/` folder, install the dependencies listed above, make sure Tailwind is
set up, then:

```jsx
import SignupForm from "./components/SignupForm";

<SignupForm />;
```
=======
# signup-From-
>>>>>>> 85e36e72bb7a27491965baf4ccc92eb526a94229
