// İnce çizgili simge seti (24×24, 1.5 çizgi). Renk, çevredeki yazı renginden gelir.
const paths = {
  sea: "M2 8.5q2.5-2.5 5 0t5 0t5 0t5 0M2 13.5q2.5-2.5 5 0t5 0t5 0t5 0M5 18.5q2.5-2.5 5 0t5 0t5 0",
  sun: "M3 18h18M6.5 18a5.5 5.5 0 0 1 11 0M12 6.5V4.5M6.2 9.7 4.8 8.3M17.8 9.7l1.4-1.4M3.5 14.5h1.5M19 14.5h1.5",
  layers: "M3 21h18M5 21V10l7-5 7 5v11M5 13.5h14M5 17.25h14M10 21v-3h4v3",
  shield: "M12 3l7 3v5.5c0 4.6-3 7.9-7 9.5-4-1.6-7-4.9-7-9.5V6zM9 12l2.2 2.2L15.5 10",
  leaf: "M6 18.5C3.5 10 9 4 20 4c.5 10.5-5.5 16-14 14.5zM4 20c3.5-4 7-6.5 11-8.5",
  smart: "M3.5 11 12 4.5l8.5 6.5v9a.5.5 0 0 1-.5.5H4a.5.5 0 0 1-.5-.5zM8.8 14.2a4.6 4.6 0 0 1 6.4 0M10.6 16.3a2 2 0 0 1 2.8 0",
  car: "M4 16.5v-4l2.2-5h11.6l2.2 5v4zM4 12.5h16M7.5 19.5v-3M16.5 19.5v-3M7.5 14.5h.01M16.5 14.5h.01",
  plug: "M9 3v5M15 3v5M6.5 8h11v3a5.5 5.5 0 0 1-11 0zM12 16.5V21",
  bolt: "M13 2.5 4.5 14H11l-1 7.5L19.5 10H13z",
  gym: "M6.5 7v10M17.5 7v10M3.5 9.5v5M20.5 9.5v5M6.5 12h11",
  kids: "M4 21 8 4h8l4 17M10 4v9M14 4v9M9 13h6M6.4 11h11.2",
  bike: "M6 17.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM18 17.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM6 14l4-6.5h5L18 14M10 7.5 12.5 14H6M9 5h3",
  drop: "M12 3.5s6 6.4 6 10.5a6 6 0 0 1-12 0c0-4.1 6-10.5 6-10.5z",
  beach: "M12 4a8 8 0 0 1 8 8H4a8 8 0 0 1 8-8zM12 12v8M7 20h10",
  town: "M4 9.5 5.5 4h13L20 9.5M4 9.5h16V20H4zM9.5 20v-5.5h5V20",
  school: "M2.5 9 12 4.5 21.5 9 12 13.5zM6.5 11v4.8c3 2.2 8 2.2 11 0V11M21.5 9v5",
  hospital: "M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM12 8v8M8 12h8",
  marina: "M12 3v13M12 4l6.5 10.5H12M11 7.5l-5 7h5M3 18.5c3 2 15 2 18 0",
  plane: "M21 15.5v-2l-8-5V3.8a1.3 1.3 0 0 0-2.6 0v4.7l-8 5v2l8-2.5v4.7L8.5 19v1.5l3.2-.8 3.3.8V19l-1.9-1.3V13z",
  pool: "M8 4.5v10M15 4.5v10M8 7.5h7M8 11h7M2 18.5q2.5-2.5 5 0t5 0t5 0t5 0",
  pin: "M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3.2 2",
  phone: "M5 4h3.5l2 5-2.4 1.5a11 11 0 0 0 5.4 5.4L15 13.5l5 2V19a1.5 1.5 0 0 1-1.5 1.5A15.5 15.5 0 0 1 3.5 5.5 1.5 1.5 0 0 1 5 4z",
  mail: "M4 5.5h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1zM3.5 7l8.5 6 8.5-6",
  whatsapp: "M20 11.6a8.4 8.4 0 0 1-12.4 7.4L3.5 20.3l1.3-3.9A8.4 8.4 0 1 1 20 11.6zM9 8.5c.3 2.8 2.7 5.6 6 6.3l1-1.6-2-1-1 .9c-1-.5-1.9-1.4-2.4-2.4l.9-1-1-2z",
  arrow: "M5 12h14M13 6l6 6-6 6",
  download: "M12 4v11M7 10.5l5 5 5-5M5 20h14",
  check: "M5 12.5l4.5 4.5L19 7.5",
  plus: "M12 5v14M5 12h14",
  key: "M8.5 19.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zM11.7 11.8 20 3.5M16.5 7l2.5 2.5M14.5 9l2 2",
  doc: "M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 16.5h6",
  calendar: "M4.5 6h15v14h-15zM4.5 10h15M8.5 3.5V7M15.5 3.5V7",
} as const;

export type IconName = keyof typeof paths;

export function Icon({ name, className = "h-6 w-6" }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path d={paths[name]} />
    </svg>
  );
}
