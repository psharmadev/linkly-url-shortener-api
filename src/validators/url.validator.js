
import { z } from "zod";

export const createUrlSchema = z.object({
  originalUrl: z
  .string()
  .url("Please provide a valid URL")
  .pipe(
    z.string().refine(
      (value) => {
        const url = new URL(value);

        return ["http:", "https:"].includes(url.protocol);
      },
      {
        message: "Only HTTP and HTTPS URLs are allowed",
      }
    )
  ),

  customAlias: z
    .string()
    .min(3, "Custom alias must be at least 3 characters")
    .max(30, "Custom alias cannot exceed 30 characters")
    .regex(
      /^[a-zA-Z0-9_-]+$/,
      "Custom alias can only contain letters, numbers, hyphens and underscores"
    )
    .optional(),

  expiresAt: z
    .string()
    .datetime()
    .refine(
        (value) => new Date(value) > new Date(),
        "Expiration date must be in the future"
    )
    .optional(),
});
