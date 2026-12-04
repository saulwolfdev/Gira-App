const paths = {
  home: "M3 10 12 3l9 7v10h-6v-7H9v7H3z",
  grid: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  tag: "M20 3h-8L3 12l9 9 9-9V4z M16 7v2",
  user: "M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M4 21v-2a8 8 0 0 1 16 0v2z",
  cart: "M2 3h3l4 13h10l3-10H6 M10 21h.1 M19 21h.1",
  back: "M15 4l-8 8 8 8",
  search: "M21 21l-4.35-4.35M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0z",
  pin: "M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0z M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0z",
  chevron: "m6 9 6 6 6-6",
  forward: "m9 5 7 7-7 7",
  close: "M6 6l12 12M18 6 6 18",
  box: "m12 3 9 5v8l-9 5-9-5V8z M3 8l9 5 9-5 M12 13v8",
  clock: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z M12 6v6l4 2",
  plus: "M12 5v14M5 12h14",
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
