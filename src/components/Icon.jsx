const paths = {
  camera: 'M7 8h3l1.2-2h5.6L18 8h3v12H7V8Zm7 10a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z M14 16a2 2 0 1 1 0-4 2 2 0 0 1 0 4Z',
  video: 'M6 7h11v10H6V7Zm11 3 5-3v10l-5-3v-4Z',
  film: 'M5 5h18v18H5V5Zm4 0v18M19 5v18M5 10h4M5 18h4M19 10h4M19 18h4',
  spark: 'M14 3l2.1 6.4L23 11l-6.2 2.8L14 21l-2.8-7.2L5 11l6.9-1.6L14 3Z',
  church: 'M14 4v4M12 6h4M7 24V12l7-4 7 4v12M10 24v-7h8v7',
  broadcast: 'M14 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM8.5 19.5a8 8 0 0 1 0-13M19.5 6.5a8 8 0 0 1 0 13M4.5 23.5a14 14 0 0 1 0-21M23.5 2.5a14 14 0 0 1 0 21',
  design: 'M5 21l4.5-1 10-10a2.8 2.8 0 0 0-4-4l-10 10L5 21Zm14-14 2 2M4 25h20',
  calendar: 'M7 5v4M21 5v4M5 10h18M6 7h16v16H6V7Zm4 7h4v4h-4v-4Z',
  brand: 'M14 3l10 5v12l-10 5-10-5V8l10-5Zm0 5-5 2.5v6L14 19l5-2.5v-6L14 8Z',
  consulting: 'M6 22v-6M14 22V8M22 22V4M4 22h20M10 12h8',
  menu: 'M4 7h20M4 14h20M4 21h20',
  close: 'M6 6l16 16M22 6 6 22',
  arrow: 'M5 14h18M16 7l7 7-7 7',
  phone: 'M8 5l4 4-3 3c2 4 5 7 9 9l3-3 4 4-2 4c-1 1-3 1-5 0C11 23 5 17 3 10c-1-2-1-4 0-5l5-2Z',
  mail: 'M4 6h20v16H4V6Zm0 1 10 8 10-8',
  map: 'M5 6l6-3 8 3 6-3v18l-6 3-8-3-6 3V6Zm6-3v18M19 6v18',
  moon: 'M21 18.5A9 9 0 0 1 10.5 6 7 7 0 1 0 21 18.5Z',
  sun: 'M14 19a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM14 2v3M14 23v3M2 14h3M23 14h3M5.5 5.5l2.1 2.1M20.4 20.4l2.1 2.1M22.5 5.5l-2.1 2.1M7.6 20.4l-2.1 2.1'
};

export function Icon({ name, size = 28, decorative = true }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={decorative ? 'true' : undefined}
      focusable="false"
    >
      <path d={paths[name] || paths.spark} />
    </svg>
  );
}
