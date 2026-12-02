import { useId } from "react";

export interface BottleAppearance {
  name: string;
  glass: string;
  label: string;
  alt?: string;
}

export function Bottle({ name, glass, label, alt }: BottleAppearance) {
  const gradientId = useId();

  return (
    <svg
      className="bottle"
      viewBox="0 0 150 320"
      role={alt ? "img" : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
    >
      <defs>
        <linearGradient id={gradientId}>
          <stop stopColor="#10160e" />
          <stop offset=".38" stopColor={glass} />
          <stop offset=".65" stopColor={glass} />
          <stop offset="1" stopColor="#10150c" />
        </linearGradient>
      </defs>
      <path
        d="M55 14h40v64c0 25 28 35 30 57l6 155q0 22-19 23H38q-19-1-19-23l6-155c2-22 30-32 30-57z"
        fill={"url(#" + gradientId + ")"}
        stroke="#ffffff35"
      />
      <rect x="51" y="8" width="48" height="15" rx="4" fill="#ddd" />
      <path d="M58 33h34v53H58z" fill={label} />
      <rect x="24" y="151" width="102" height="100" rx="5" fill={label} />
      <ellipse cx="75" cy="199" rx="46" ry="36" fill={glass} stroke="#fff9" />
      <text
        x="75"
        y="200"
        textAnchor="middle"
        fontSize={name.length > 10 ? 12 : 16}
        fontWeight="bold"
        fontStyle="italic"
        fill="white"
      >
        {name}
      </text>
      <text x="75" y="216" textAnchor="middle" fill="white" fontSize="8">
        1 L
      </text>
      <path
        d="M37 130q-7 80-6 155"
        fill="none"
        stroke="#fff4"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}
