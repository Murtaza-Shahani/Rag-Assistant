// src/components/profile/ProfileForm.tsx
"use client";

import { useRef, useState, type ChangeEvent } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Camera, Lock, LoaderCircle } from "lucide-react";
import {
  profileSchema,
  ACCEPTED_IMAGE_TYPES,
  MAX_AVATAR_SIZE_MB,
  type ProfileFormValues,
} from "@/schemas/profile.schema";
import type { UserProfile } from "@/types";
import { Avatar } from "@/components/ui/Avatar";
import { cn } from "@/lib/cn";

// Reads a File into a "data:image/png;base64,..." string an <img> can show.
function readAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

interface ProfileFormProps {
  user: UserProfile;
  onSave: (updated: UserProfile) => Promise<void>;
  onCancel: () => void;
}

export function ProfileForm({ user, onSave, onCancel }: ProfileFormProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  // What the avatar shows: the new picture if one was picked, otherwise the current one.
  const [preview, setPreview] = useState<string | null>(user.avatarUrl ?? null);

  const {
    register,
    handleSubmit,
    setValue,
    trigger,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: user.name, avatar: undefined },
  });

  async function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = ""; // allow picking the same file again
    if (!file) return;

    setValue("avatar", file, { shouldDirty: true });
    const isValid = await trigger("avatar"); // run the Zod rules for this one field now
    if (isValid) setPreview(await readAsDataUrl(file)); // only preview images that passed
  }

  async function onSubmit(values: ProfileFormValues) {
    console.log("Profile form values:", values); // later: send to the API as FormData
    await onSave({
      ...user,
      name: values.name,
      avatarUrl: preview ?? undefined,
    });
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {/* ---------- Picture ---------- */}
      <div className="flex items-center gap-5">
        <div className="relative">
          <Avatar name={user.name} src={preview} size="lg" />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            aria-label="Change profile picture"
            className="absolute -bottom-1 -right-1 flex size-8 items-center justify-center rounded-full border-2 border-surface bg-sidebar text-white transition-colors hover:bg-brand"
          >
            <Camera size={14} />
          </button>
        </div>
        <div>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="text-sm font-medium text-brand hover:underline"
          >
            Change photo
          </button>
          <p className="mt-0.5 text-xs text-ink-muted">
            PNG, JPG, WEBP or GIF · up to {MAX_AVATAR_SIZE_MB} MB
          </p>
          {errors.avatar && (
            <p className="mt-1 text-xs text-red-600">{errors.avatar.message}</p>
          )}
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept={ACCEPTED_IMAGE_TYPES.join(",")}
          onChange={handleImageChange}
          className="hidden"
        />
      </div>

      {/* ---------- Name (editable) ---------- */}
      <div>
        <label
          htmlFor="profile-name"
          className="mb-1.5 block text-sm font-medium text-ink"
        >
          Full name
        </label>
        <input
          id="profile-name"
          type="text"
          {...register("name")}
          className={cn(
            "w-full rounded-lg border bg-surface px-3 py-2 text-sm text-ink outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand/20",
            errors.name ? "border-red-400" : "border-surface-border",
          )}
        />
        {errors.name && (
          <p className="mt-1.5 text-xs text-red-600">{errors.name.message}</p>
        )}
      </div>

      {/* ---------- Email (read-only, not part of the form values) ---------- */}
      <div>
        <label
          htmlFor="profile-email"
          className="mb-1.5 block text-sm font-medium text-ink"
        >
          Email
        </label>
        <div className="relative">
          <input
            id="profile-email"
            type="email"
            value={user.email}
            readOnly
            className="w-full cursor-not-allowed rounded-lg border border-surface-border bg-canvas px-3 py-2 pr-9 text-sm text-ink-muted outline-none"
          />
          <Lock
            size={14}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted"
          />
        </div>
        <p className="mt-1.5 text-xs text-ink-muted">
          Your email is used to sign in and can&apos;t be changed.
        </p>
      </div>

      {/* ---------- Buttons ---------- */}
      <div className="flex justify-end gap-3 border-t border-surface-border pt-5">
        <button
          type="button"
          onClick={onCancel}
          disabled={isSubmitting}
          className="rounded-lg border border-surface-border px-4 py-2 text-sm font-medium text-ink-muted transition-colors hover:bg-canvas disabled:opacity-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={!isDirty || isSubmitting} // nothing changed → nothing to save
          className="flex items-center gap-2 rounded-lg bg-brand-gradient px-5 py-2 text-sm font-medium text-white shadow-lg shadow-brand/30 transition-opacity hover:opacity-90 disabled:opacity-50 disabled:shadow-none"
        >
          {isSubmitting && <LoaderCircle size={16} className="animate-spin" />}
          {isSubmitting ? "Saving..." : "Save changes"}
        </button>
      </div>
    </form>
  );
}
