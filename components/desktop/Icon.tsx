const strokes = {
  arrow: <path d="M5 19 19 5M6 5h13v13" />,
  left: <path d="M15 5l-7 7 7 7" />,
  right: <path d="M9 5l7 7-7 7" />,
  close: <path d="M5 5l14 14M19 5 5 19" />,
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
