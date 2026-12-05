// src/components/layout/Header.tsx
// Top bar shown on every page. Left side is reserved for global search (later);
// right side holds the profile menu.
import { MOCK_USER } from "@/lib/mock-data";
import { ProfileMenu } from "@/components/profile/ProfileMenu";

export function Header() {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-surface-border bg-surface px-6 lg:px-8">
      <div>{/* Global search goes here later */}</div>
      <ProfileMenu initialUser={MOCK_USER} />
    </header>
  );
}
