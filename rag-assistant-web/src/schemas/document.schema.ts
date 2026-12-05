// src/schemas/document.schema.ts
// Zod schemas = the RULES a form must pass before we send anything to the API.
import { z } from "zod";
import { DOCUMENT_CATEGORIES } from "@/types";

export const MAX_FILE_SIZE_MB = 10;
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;

// We check the file extension, not the MIME type: browsers often report
// an empty MIME type for .md files.
export const ACCEPTED_EXTENSIONS = [".pdf", ".docx", ".txt", ".md"] as const;

export const uploadSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Document title must be at least 3 characters")
    .max(120, "Document title must be 120 characters or fewer"),

  category: z.enum(DOCUMENT_CATEGORIES, { error: "Please choose a category" }),

  // z.custom lets us validate things Zod has no built-in type for, like a File.
  // Each .refine() adds one more rule, with its own error message.
  file: z
    .custom<File>(
      (value) => value instanceof File,
      "Please select a file to upload",
    )
    .refine(
      (file) => file.size <= MAX_FILE_SIZE_BYTES,
      `File must be ${MAX_FILE_SIZE_MB} MB or smaller`,
    )
    .refine(
      (file) =>
        ACCEPTED_EXTENSIONS.some((ext) =>
          file.name.toLowerCase().endsWith(ext),
        ),
      "Unsupported file type. Use PDF, DOCX, TXT or MD",
    ),
});

// The TypeScript type is generated FROM the schema, so they can never disagree.
export type UploadFormValues = z.infer<typeof uploadSchema>;
