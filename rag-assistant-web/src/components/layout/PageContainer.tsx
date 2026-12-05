// src/components/layout/PageContainer.tsx
// The standard frame for every page: same max width, centering, padding and
// vertical spacing. Change it here and every page follows.
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface PageContainerProps {
  children: ReactNode; // whatever is placed between <PageContainer> and </PageContainer>
  className?: string; // optional extra classes for special cases
}

export function PageContainer({ children, className }: PageContainerProps) {
  return (
    <div className={cn("mx-auto w-full max-w-page space-y-6 p-6 lg:p-8", className)}>
      {children}
    </div>
  );
}
