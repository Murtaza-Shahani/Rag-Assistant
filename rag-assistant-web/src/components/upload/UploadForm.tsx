// src/components/upload/UploadForm.tsx
"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { LoaderCircle, CloudUpload } from "lucide-react";
import { uploadSchema, type UploadFormValues } from "@/schemas/document.schema";
import { DOCUMENT_CATEGORIES } from "@/types";
import { titleFromFileName } from "@/lib/format";
import { cn } from "@/lib/cn";
import { FileDropzone } from "./FileDropzone";

// Shared input styling; the red border is added when a field has an error.
const inputClass =
  "w-full rounded-lg border bg-surface px-3 py-2 text-sm text-ink outline-none transition-colors placeholder:text-ink-muted/60 focus:border-brand focus:ring-2 focus:ring-brand/20";

export function UploadForm() {
  const {
    register,
    control,
    handleSubmit,
    setValue,
    getValues,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<UploadFormValues>({
    resolver: zodResolver(uploadSchema), // Zod checks every field on submit
    defaultValues: { title: "", category: undefined, file: undefined },
  });

  // Runs ONLY if validation passed, so `values` is guaranteed to be valid here.
  async function onSubmit(values: UploadFormValues) {
    // FormData is the format used to send files over HTTP (multipart/form-data).
    // We build it now so the API step later is a one-line change.
    const formData = new FormData();
    formData.append("title", values.title);
    formData.append("category", values.category);
    formData.append("file", values.file);

    console.log("Upload form values:", values);
    console.log("FormData to send:", Object.fromEntries(formData.entries()));

    await new Promise((resolve) => setTimeout(resolve, 800)); // fake network delay

    toast.success(`"${values.title}" is ready to upload`, {
      description: "Logged to the browser console. API coming soon.",
    });
    reset(); // back to the empty form
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {/* ---------- File ---------- */}
      <div>
        <label className="mb-1.5 block text-sm font-medium text-ink">
          File
        </label>
        {/* Controller connects a custom component (not a plain <input>) to the form */}
        <Controller
          name="file"
          control={control}
          render={({ field, fieldState }) => (
            <FileDropzone
              value={field.value}
              error={fieldState.error?.message}
              onChange={(file) => {
                field.onChange(file);
                // Convenience: fill the title from the file name if it's still empty
                if (file && !getValues("title")) {
                  setValue("title", titleFromFileName(file.name), {
                    shouldValidate: true,
                  });
                }
              }}
            />
          )}
        />
      </div>

      {/* ---------- Title ---------- */}
      <div>
        <label
          htmlFor="title"
          className="mb-1.5 block text-sm font-medium text-ink"
        >
          Document title
        </label>
        <input
          id="title"
          type="text"
          placeholder="e.g. Employee Handbook 2025"
          {...register("title")}
          className={cn(
            inputClass,
            errors.title ? "border-red-400" : "border-surface-border",
          )}
        />
        {errors.title && (
          <p className="mt-1.5 text-xs text-red-600">{errors.title.message}</p>
        )}
      </div>

      {/* ---------- Category ---------- */}
      <div>
        <label
          htmlFor="category"
          className="mb-1.5 block text-sm font-medium text-ink"
        >
          Category
        </label>
        <select
          id="category"
          defaultValue=""
          {...register("category")}
          className={cn(
            inputClass,
            errors.category ? "border-red-400" : "border-surface-border",
          )}
        >
          <option value="" disabled>
            Select a category
          </option>
          {DOCUMENT_CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
        {errors.category && (
          <p className="mt-1.5 text-xs text-red-600">
            {errors.category.message}
          </p>
        )}
      </div>

      {/* ---------- Submit ---------- */}
      <div className="flex justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={() => reset()}
          disabled={isSubmitting}
          className="rounded-lg border border-surface-border px-4 py-2 text-sm font-medium text-ink-muted transition-colors hover:bg-canvas disabled:opacity-50"
        >
          Clear
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex items-center gap-2 rounded-lg bg-brand-gradient px-5 py-2 text-sm font-medium text-white shadow-lg shadow-brand/30 transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {isSubmitting ? (
            <LoaderCircle size={16} className="animate-spin" />
          ) : (
            <CloudUpload size={16} />
          )}
          {isSubmitting ? "Uploading..." : "Upload document"}
        </button>
      </div>
    </form>
  );
}
