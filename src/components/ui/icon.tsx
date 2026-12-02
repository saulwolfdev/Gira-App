const paths = {
  home: "M3 10 12 3l9 7v10h-6v-7H9v7H3z",
  grid: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  tag: "M20 3h-8L3 12l9 9 9-9V4z M16 7v2",
  user: "M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M4 21v-2a8 8 0 0 1 16 0v2z",
  cart: "M2 3h3l4 13h10l3-10H6 M10 21h.1 M19 21h.1",
  back: "M15 4l-8 8 8 8",
  menu: "M4 6h16 M4 12h16 M4 18h16",
};

export type IconName = keyof typeof paths;

export function Icon({ name }: { name: IconName }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
