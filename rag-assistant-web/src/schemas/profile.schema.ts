// src/schemas/profile.schema.ts
import { z } from "zod";

export const MAX_AVATAR_SIZE_MB = 2;
const MAX_AVATAR_SIZE_BYTES = MAX_AVATAR_SIZE_MB * 1024 * 1024;
export const ACCEPTED_IMAGE_TYPES = [
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
];

export const profileSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(60, "Name must be 60 characters or fewer"),

  // Optional: only present when the user picked a new picture.
  avatar: z
    .custom<File>((value) => value instanceof File, "Please choose an image")
    .refine(
      (file) => ACCEPTED_IMAGE_TYPES.includes(file.type),
      "Use a PNG, JPG, WEBP or GIF image",
    )
    .refine(
      (file) => file.size <= MAX_AVATAR_SIZE_BYTES,
      `Image must be ${MAX_AVATAR_SIZE_MB} MB or smaller`,
    )
    .optional(),
});

export type ProfileFormValues = z.infer<typeof profileSchema>;
