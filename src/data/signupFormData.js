// All copy and static content for the signup form lives here.
// Nothing user-facing is hardcoded inside the JSX components.

export const brand = {
  productName: "Ledger",
  headline: "Where study turns into practice.",
  intro:
    "Ledger connects people who are still learning with people who already do the job. One account, two kinds of member — tell us which one you are.",
  features: [
    "A single profile that follows you from classroom to first role",
    "Mentor matching built around your actual coursework or your actual stack",
    "Weekly check-ins instead of a one-time onboarding email",
  ],
  footnote: "Already keeping a ledger with us?",
  footnoteLinkLabel: "Sign in",
};

export const accountTypes = [
  {
    value: "student",
    icon: "GraduationCap",
    label: "Student",
    description: "Still enrolled, looking for mentorship and a first project.",
  },
  {
    value: "professional",
    icon: "Briefcase",
    label: "Professional",
    description: "Working already, here to mentor or to switch tracks.",
  },
];

export const sections = {
  identity: "Your account",
  security: "Choose a password",
  student: "Your studies",
  professional: "Your work",
};

export const fields = {
  fullName: { label: "Full name", placeholder: "Alex Morgan" },
  email: { label: "Email", placeholder: "alex@example.com" },
  password: { label: "Password", placeholder: "At least 8 characters" },
  confirmPassword: { label: "Confirm password", placeholder: "Type it again" },
  dateOfBirth: { label: "Date of birth" },
  college: { label: "College or university", placeholder: "Vaagdevi Degree & PG College" },
  graduationYear: { label: "Graduation year", placeholder: "2026" },
  company: { label: "Company", placeholder: "Where you work now" },
  role: { label: "Job title", placeholder: "Software Engineer" },
  terms: "I agree to the terms of service and privacy policy.",
};

export const passwordStrengthLabels = ["Too weak", "Getting there", "Solid", "Strong"];

export const submitCopy = {
  idle: "Create account",
  loading: "Creating account…",
};

export const successCopy = {
  title: "You're in the ledger.",
  body: "Your account is ready. A confirmation link is on its way to your inbox.",
  cta: "Sign up another account",
};

export const serverErrors = {
  emailTaken: "That email is already registered. Try signing in instead.",
};

export const ageMinimum = 16;
