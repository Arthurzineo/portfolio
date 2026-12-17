const strokes = {
  arrow: <path d="M5 19 19 5M6 5h13v13" />,
  down: <path d="M12 3v17M5 13l7 7 7-7" />,
  up: <path d="M12 21V4M5 11l7-7 7 7" />,
  left: <path d="M15 5l-7 7 7 7" />,
  right: <path d="M9 5l7 7-7 7" />,
  plus: <path d="M3 12h18M12 3v18" />,
  close: <path d="M5 5l14 14M19 5 5 19" />,
  menu: <path d="M2 8h20M2 16h20" />,
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="7.5" />
      <path d="m16 16 5 5" />
    </>
  ),
  pin: (
    <>
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1116 0Z" />
      <circle cx="12" cy="10" r="2.7" />
    </>
  ),
  map: (
    <>
      <circle cx="12" cy="4.5" r="2.5" />
      <circle cx="4.5" cy="17.5" r="2.5" />
      <circle cx="19.5" cy="17.5" r="2.5" />
      <circle cx="12" cy="13" r="2" />
      <path d="m10.5 6.5-5 8.5M13.5 6.5l5 8.5M7 18h10M12 7v4m-2 3-3 2m7-2 3 2" />
    </>
  ),
  expand: <path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6" />,
  linkedin: (
    <path
      fill="currentColor"
      stroke="none"
      d="M20.45 2H3.55A1.56 1.56 0 0 0 2 3.56v16.88C2 21.3 2.7 22 3.55 22h16.9c.86 0 1.55-.7 1.55-1.56V3.56C22 2.7 21.3 2 20.45 2ZM8 19H5V9.5h3V19ZM6.5 8.2a1.74 1.74 0 1 1 0-3.48 1.74 1.74 0 0 1 0 3.48ZM19 19h-3v-4.65c0-1.1-.02-2.52-1.54-2.52-1.54 0-1.78 1.2-1.78 2.44V19h-3V9.5h2.88v1.3h.04a3.16 3.16 0 0 1 2.85-1.56c3.04 0 3.55 1.95 3.55 4.51Z"
    />
  ),
  github: (
    <path
      fill="currentColor"
      stroke="none"
      d="M12 1.2A11 11 0 0 0 8.52 22.64c.55.1.75-.24.75-.53v-2.05c-3.06.66-3.7-1.3-3.7-1.3-.5-1.27-1.22-1.61-1.22-1.61-1-.69.08-.67.08-.67 1.1.08 1.68 1.13 1.68 1.13.98 1.69 2.58 1.2 3.21.92.1-.71.39-1.2.7-1.47-2.44-.28-5.01-1.22-5.01-5.44 0-1.2.43-2.18 1.13-2.95-.11-.28-.49-1.4.11-2.91 0 0 .92-.3 3.03 1.12a10.57 10.57 0 0 1 5.51 0c2.1-1.42 3.03-1.12 3.03-1.12.6 1.51.22 2.63.1 2.91.71.77 1.13 1.75 1.13 2.95 0 4.23-2.57 5.15-5.02 5.43.4.34.75 1.01.75 2.04v3.02c0 .29.2.64.76.53A11 11 0 0 0 12 1.2Z"
    />
  ),
};

export function Icon({ name, size = 19 }: { name: keyof typeof strokes; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {strokes[name]}
    </svg>
  );
}
