// src/components/dashboard/Sparkline.tsx
// Tiny line chart drawn with SVG. The color comes from the text color
// (stroke="currentColor"), so the parent controls it with classes like text-emerald-500.

interface SparklineProps {
  data: number[];
  className?: string;
}

const WIDTH = 100;
const HEIGHT = 32;
const PADDING = 2; // keeps the line from touching the top/bottom edges

export function Sparkline({ data, className }: SparklineProps) {
  if (data.length < 2) return null; // a line needs at least 2 points

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1; // avoid dividing by 0 when all values are equal

  // Convert each value into an "x,y" point inside the 100×32 box.
  // SVG's y axis points DOWN, so we flip: bigger value → smaller y → higher on screen.
  const points = data
    .map((value, index) => {
      const x = (index / (data.length - 1)) * WIDTH;
      const y =
        HEIGHT - PADDING - ((value - min) / range) * (HEIGHT - PADDING * 2);
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <polyline
        points={points}
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
