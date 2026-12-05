import Image from "next/image";
import { cn } from "@/lib/cn";

const SIZES = {
  sm: { px: 32, className: "size-8 text-xs" },
  md: { px: 40, className: "size-10 text-sm" },
  lg: { px: 96, className: "size-24 text-2xl" },
} as const;

interface AvatarProps {
  name: string;
  src?: string;
  size?: keyof typeof SIZES;
  className?: string;
}

function getInitials(name: string): string {
  return name
    .split("")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toLocaleUpperCase())
    .join("");
}

export function Avatar({ name, src, size = "md", className }: AvatarProps) {
  const { px, className: sizeClass } = SIZES[size];

  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-brand-gradient font-semibold text-white",
        sizeClass,
        className,
      )}
    >
      {src ? (
        // unoptimized: the image is a local preview (data: URL), not a file Next.js can resize
        <Image
          src={src}
          alt={name}
          width={px}
          height={px}
          unoptimized
          className="size-full object-cover"
        />
      ) : (
        <span aria-hidden="true">{getInitials(name)}</span>
      )}
    </div>
  );
}
