import { z } from "zod";

import { ageMinimum } from "../data/signupFormData";

// Fields shared by every account type.
const commonShape = {
  fullName: z
    .string()
    .trim()
    .min(2, "Enter your full name"),
  email: z.string().trim().email("Enter a valid email address"),
  password: z
    .string()
    .min(8, "Use at least 8 characters")
    .regex(/[a-z]/, "Add a lowercase letter")
    .regex(/[A-Z]/, "Add an uppercase letter")
    .regex(/[0-9]/, "Add a number"),
  confirmPassword: z.string().min(1, "Confirm your password"),
  dateOfBirth: z.string().min(1, "Enter your date of birth"),
  terms: z.boolean().refine((value) => value === true, {
    message: "You need to accept the terms to continue",
  }),
};

const studentSchema = z.object({
  ...commonShape,
  accountType: z.literal("student"),
  college: z.string().trim().min(2, "Enter your college or university"),
  graduationYear: z
    .string()
    .trim()
    .regex(/^\d{4}$/, "Enter a 4-digit year"),
});

const professionalSchema = z.object({
  ...commonShape,
  accountType: z.literal("professional"),
  company: z.string().trim().min(2, "Enter your company name"),
  role: z.string().trim().min(2, "Enter your job title"),
});

const signupUnion = z.discriminatedUnion("accountType", [
  studentSchema,
  professionalSchema,
]);

function calculateAge(dateOfBirth) {
  const dob = new Date(dateOfBirth);
  if (Number.isNaN(dob.getTime())) return null;

  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  const monthDiff = today.getMonth() - dob.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
    age -= 1;
  }
  return age;
}

export const signupSchema = signupUnion.superRefine((data, ctx) => {
  if (data.password !== data.confirmPassword) {
    ctx.addIssue({
      code: "custom",
      message: "Passwords don't match",
      path: ["confirmPassword"],
    });
  }

  const age = calculateAge(data.dateOfBirth);
  if (age === null || age < ageMinimum) {
    ctx.addIssue({
      code: "custom",
      message: `You must be at least ${ageMinimum} years old`,
      path: ["dateOfBirth"],
    });
  }
});

export const defaultValues = {
  accountType: "student",
  fullName: "",
  email: "",
  password: "",
  confirmPassword: "",
  dateOfBirth: "",
  terms: false,
  college: "",
  graduationYear: "",
  company: "",
  role: "",
};
