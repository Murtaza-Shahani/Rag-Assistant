// src/lib/cn.ts
// Joins class names, skipping false/null/undefined.
// cn('a', isOpen && 'b', 'c')  →  'a b c'  or  'a c'
export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}
