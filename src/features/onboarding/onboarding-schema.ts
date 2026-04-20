import { z } from "zod";

export const onboardingSchema = z.object({
  fullName: z.string().min(2, "Must be at least 2 characters"),

  email: z.email("Invalid email"),

  password: z
    .string()
    .min(8, "Must be at least 8 characters")
    .regex(/\d/, "Must include at least one number"),

  teamSize: z.enum(["Solo", "Small", "Medium", "Large"], {
    message: "Please select a team size",
  }),

  acceptedTerms: z.boolean().refine((v) => v === true, {
    message: "You must accept the terms",
  }),
});

export type OnBoardingFormValues = z.infer<typeof onboardingSchema>
