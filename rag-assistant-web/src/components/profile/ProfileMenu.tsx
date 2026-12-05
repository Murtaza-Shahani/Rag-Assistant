// src/components/profile/ProfileMenu.tsx
// Top-right avatar button → dropdown (My profile / Log out) → profile modal or logout confirm.
"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, LogOut, User } from "lucide-react";
import { toast } from "sonner";
import type { UserProfile } from "@/types";
import { Avatar } from "@/components/ui/Avatar";
import { Modal } from "@/components/ui/Modal";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { cn } from "@/lib/cn";
import { ProfileForm } from "./ProfileForm";

interface ProfileMenuProps {
  initialUser: UserProfile;
}

export function ProfileMenu({ initialUser }: ProfileMenuProps) {
  // Temporary: the user lives here until we have a real API (then: a React Query hook).
  const [user, setUser] = useState(initialUser);

  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);

  // Close the dropdown when clicking anywhere outside it, or pressing Escape.
  useEffect(() => {
    if (!menuOpen) return;

    function handlePointerDown(event: PointerEvent) {
      // .contains() = "is the clicked element inside our menu?"
      if (!menuRef.current?.contains(event.target as Node)) setMenuOpen(false);
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  async function handleSaveProfile(updated: UserProfile) {
    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 600)); // fake API delay
    setUser(updated);
    setIsSaving(false);
    setProfileOpen(false);
    toast.success("Profile updated");
  }

  function handleLogout() {
    setLogoutOpen(false);
    console.log("Logout clicked"); // later: clear the session and redirect to /login
    toast.success("You have been logged out");
  }

  return (
    <div ref={menuRef} className="relative">
      {/* ---------- Trigger button ---------- */}
      <button
        type="button"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={menuOpen}
        className="flex items-center gap-3 rounded-full py-1 pl-1 pr-3 transition-colors hover:bg-canvas"
      >
        <Avatar name={user.name} src={user.avatarUrl} size="sm" />
        <span className="hidden text-left sm:block">
          <span className="block text-sm font-medium leading-tight text-ink">
            {user.name}
          </span>
          <span className="block text-xs text-ink-muted">{user.plan}</span>
        </span>
        <ChevronDown
          size={16}
          className={cn(
            "text-ink-muted transition-transform",
            menuOpen && "rotate-180",
          )}
        />
      </button>

      {/* ---------- Dropdown ---------- */}
      {menuOpen && (
        <div
          role="menu"
          className="absolute right-0 top-full z-40 mt-2 w-60 overflow-hidden rounded-xl border border-surface-border bg-surface shadow-xl"
        >
          <div className="flex items-center gap-3 border-b border-surface-border px-4 py-3">
            <Avatar name={user.name} src={user.avatarUrl} size="md" />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-ink">
                {user.name}
              </p>
              <p className="truncate text-xs text-ink-muted">{user.email}</p>
            </div>
          </div>

          <div className="p-1.5">
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setMenuOpen(false);
                setProfileOpen(true);
              }}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-ink transition-colors hover:bg-canvas"
            >
              <User size={16} className="text-ink-muted" />
              My profile
            </button>
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setMenuOpen(false);
                setLogoutOpen(true);
              }}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-red-600 transition-colors hover:bg-red-50"
            >
              <LogOut size={16} />
              Log out
            </button>
          </div>
        </div>
      )}

      {/* ---------- Profile modal ---------- */}
      <Modal
        open={profileOpen}
        onClose={() => setProfileOpen(false)}
        title="My profile"
        description="Update your photo and personal details."
        locked={isSaving}
      >
        <ProfileForm
          user={user}
          onSave={handleSaveProfile}
          onCancel={() => setProfileOpen(false)}
        />
      </Modal>

      {/* ---------- Logout confirmation (reusing our ConfirmDialog) ---------- */}
      <ConfirmDialog
        open={logoutOpen}
        title="Log out?"
        description="You will need to sign in again to access your documents."
        confirmLabel="Log out"
        onConfirm={handleLogout}
        onCancel={() => setLogoutOpen(false)}
      />
    </div>
  );
}
