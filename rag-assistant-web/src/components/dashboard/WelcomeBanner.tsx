// src/components/dashboard/WelcomeBanner.tsx
import { Sparkles } from "lucide-react";

interface WelcomeBannerProps {
  name: string;
}

export function WelcomeBanner({ name }: WelcomeBannerProps) {
  const firstName = name.split(" ")[0]; // "Alex Morgan" → "Alex"

  return (
    <section className="relative overflow-hidden rounded-2xl bg-brand-gradient p-8 text-white">
      {/* Decorative icon in the corner. "absolute" positions it relative to
          the nearest "relative" parent, which is this section. */}
      <Sparkles
        size={160}
        className="pointer-events-none absolute -right-6 -top-6 text-white/10"
        aria-hidden="true"
      />

      <h1 className="text-2xl font-bold">Welcome back, {firstName} 👋</h1>
      <p className="mt-2 max-w-xl text-sm text-blue-100">
        Your knowledge base is ready. Upload documents or ask the AI assistant
        anything; answers come straight from your files, with sources.
      </p>
    </section>
  );
}
