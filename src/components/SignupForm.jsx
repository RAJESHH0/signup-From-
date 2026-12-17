import { zodResolver } from "@hookform/resolvers/zod";
import {
  Briefcase,
  CheckCircle2,
  Eye,
  EyeOff,
  GraduationCap,
  Loader2,
} from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";

import {
  accountTypes,
  fields,
  passwordStrengthLabels,
  sections,
  serverErrors,
  submitCopy,
  successCopy,
} from "../data/signupFormData";
import { defaultValues, signupSchema } from "../schemas/signupSchema";
import Field from "./Field";

const icons = { GraduationCap, Briefcase };

// Pretend network call: resolves after a short delay, and rejects with a
// "server-side" validation error when the email looks already taken.
function mockSignupRequest(data) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (data.email.trim().toLowerCase() === "taken@example.com") {
        reject({ field: "email", message: serverErrors.emailTaken });
      } else {
        resolve({ ok: true });
      }
    }, 1100);
  });
}

function passwordStrength(password) {
  if (!password) return 0;
  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;
  return Math.min(score, 3);
}

export default function SignupForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(signupSchema),
    mode: "onTouched",
    defaultValues,
  });

  const accountType = watch("accountType");
  const password = watch("password");
  const strength = passwordStrength(password);

  const onSubmit = async (data) => {
    try {
      await mockSignupRequest(data);
      setSubmitted(true);
      reset(defaultValues);
    } catch (err) {
      setError(err.field, { type: "server", message: err.message });
    }
  };

  if (submitted) {
    return (
      <div className="flex min-h-[420px] flex-col items-center justify-center gap-4 rounded-xl border border-line bg-panel px-8 py-16 text-center dark:border-dark-line dark:bg-dark-panel">
        <CheckCircle2 className="h-12 w-12 text-forest dark:text-dark-brass" />
        <h2 className="text-2xl font-semibold text-ink dark:text-dark-ink">
          {successCopy.title}
        </h2>
        <p className="max-w-sm text-slate dark:text-dark-slate">
          {successCopy.body}
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-2 rounded-md border border-line px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-brass dark:border-dark-line dark:text-dark-ink dark:hover:border-dark-brass"
        >
          {successCopy.cta}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col gap-7"
    >
      {/* Account type */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {accountTypes.map((option) => {
          const Icon = icons[option.icon];
          const checked = accountType === option.value;
          return (
            <label
              key={option.value}
              className={`flex cursor-pointer flex-col gap-1.5 rounded-lg border px-4 py-3.5 transition-colors ${
                checked
                  ? "border-brass bg-brass-bg dark:border-dark-brass dark:bg-dark-brass/10"
                  : "border-line hover:border-slate-light dark:border-dark-line dark:hover:border-dark-slate"
              }`}
            >
              <input
                type="radio"
                value={option.value}
                className="sr-only"
                {...register("accountType")}
              />
              <span className="flex items-center gap-2 text-ink dark:text-dark-ink">
                <Icon
                  className={`h-4 w-4 ${
                    checked
                      ? "text-brass-dark dark:text-dark-brass"
                      : "text-slate-light"
                  }`}
                />
                <span className="font-medium">{option.label}</span>
              </span>
              <span className="text-sm text-slate dark:text-dark-slate">
                {option.description}
              </span>
            </label>
          );
        })}
      </div>

      {/* Identity */}
      <div className="flex flex-col gap-4">
        <h3 className="border-b border-line pb-2 text-sm font-medium text-slate dark:border-dark-line dark:text-dark-slate">
          {sections.identity}
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field
            id="fullName"
            label={fields.fullName.label}
            placeholder={fields.fullName.placeholder}
            register={register("fullName")}
            error={errors.fullName}
          />
          <Field
            id="email"
            label={fields.email.label}
            placeholder={fields.email.placeholder}
            type="email"
            register={register("email")}
            error={errors.email}
          />
        </div>
        <Field
          id="dateOfBirth"
          label={fields.dateOfBirth.label}
          type="date"
          register={register("dateOfBirth")}
          error={errors.dateOfBirth}
        />
      </div>

      {/* Password */}
      <div className="flex flex-col gap-4">
        <h3 className="border-b border-line pb-2 text-sm font-medium text-slate dark:border-dark-line dark:text-dark-slate">
          {sections.security}
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field
            id="password"
            label={fields.password.label}
            placeholder={fields.password.placeholder}
            type={showPassword ? "text" : "password"}
            register={register("password")}
            error={errors.password}
            endAdornment={
              <button
                type="button"
                tabIndex={-1}
                onClick={() => setShowPassword((v) => !v)}
                className="text-slate-light hover:text-slate dark:hover:text-dark-ink"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            }
          />
          <Field
            id="confirmPassword"
            label={fields.confirmPassword.label}
            placeholder={fields.confirmPassword.placeholder}
            type={showConfirm ? "text" : "password"}
            register={register("confirmPassword")}
            error={errors.confirmPassword}
            endAdornment={
              <button
                type="button"
                tabIndex={-1}
                onClick={() => setShowConfirm((v) => !v)}
                className="text-slate-light hover:text-slate dark:hover:text-dark-ink"
                aria-label={showConfirm ? "Hide password" : "Show password"}
              >
                {showConfirm ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            }
          />
        </div>
        {password ? (
          <div className="flex items-center gap-2">
            <div className="flex h-1.5 flex-1 gap-1">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className={`h-full flex-1 rounded-full ${
                    i < strength
                      ? strength === 1
                        ? "bg-rust"
                        : strength === 2
                          ? "bg-brass"
                          : "bg-forest"
                      : "bg-line dark:bg-dark-line"
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-slate dark:text-dark-slate">
              {passwordStrengthLabels[strength]}
            </span>
          </div>
        ) : null}
      </div>

      {/* Conditional section */}
      <div className="flex flex-col gap-4">
        <h3 className="border-b border-line pb-2 text-sm font-medium text-slate dark:border-dark-line dark:text-dark-slate">
          {accountType === "student" ? sections.student : sections.professional}
        </h3>
        {accountType === "student" ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field
              id="college"
              label={fields.college.label}
              placeholder={fields.college.placeholder}
              register={register("college")}
              error={errors.college}
            />
            <Field
              id="graduationYear"
              label={fields.graduationYear.label}
              placeholder={fields.graduationYear.placeholder}
              inputMode="numeric"
              register={register("graduationYear")}
              error={errors.graduationYear}
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field
              id="company"
              label={fields.company.label}
              placeholder={fields.company.placeholder}
              register={register("company")}
              error={errors.company}
            />
            <Field
              id="role"
              label={fields.role.label}
              placeholder={fields.role.placeholder}
              register={register("role")}
              error={errors.role}
            />
          </div>
        )}
      </div>

      {/* Terms */}
      <div className="flex flex-col gap-1.5">
        <label className="flex items-start gap-2.5 text-sm text-ink dark:text-dark-ink">
          <input
            type="checkbox"
            className="mt-0.5 h-4 w-4 rounded border-line text-brass focus:ring-brass dark:border-dark-line"
            {...register("terms")}
          />
          <span>{fields.terms}</span>
        </label>
        {errors.terms ? (
          <p className="text-sm text-rust" role="alert">
            {errors.terms.message}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="flex items-center justify-center gap-2 rounded-md bg-ink px-4 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-ink-soft disabled:cursor-not-allowed disabled:opacity-70 dark:bg-dark-brass dark:text-dark-bg dark:hover:bg-dark-brass/90"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            {submitCopy.loading}
          </>
        ) : (
          submitCopy.idle
        )}
      </button>
    </form>
  );
}
