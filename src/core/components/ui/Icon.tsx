const paths = {
  shield: 'M12 3l8 3v6c0 4.5-3.2 8.3-8 9-4.8-.7-8-4.5-8-9V6l8-3z M9 12l2 2 4-4',
  user: 'M12 12a4 4 0 100-8 4 4 0 000 8z M4 20c0-3.3 3.6-6 8-6s8 2.7 8 6',
  lock: 'M6 11h12v9H6z M8 11V8a4 4 0 118 0v3',
  eye: 'M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z M12 15a3 3 0 100-6 3 3 0 000 6z',
  eyeOff: 'M3 3l18 18 M10.6 6.2A10 10 0 0112 6c6.4 0 10 6 10 6a17 17 0 01-3.2 3.9 M6.5 7.5C3.8 9.3 2 12 2 12s3.6 7 10 7c1.5 0 2.8-.4 4-.9 M9.9 9.9a3 3 0 004.2 4.2',
  refresh: 'M20 11a8 8 0 10-2.3 5.7 M20 4v7h-7',
  home: 'M3 11l9-8 9 8 M5 10v10h14V10',
  policy: 'M7 3h8l4 4v14H7z M15 3v4h4 M10 12h6 M10 16h6',
  preauth: 'M12 3l8 3v6c0 4.5-3.2 8.3-8 9-4.8-.7-8-4.5-8-9V6l8-3z M9 12l2 2 4-4',
  claim: 'M4 7h16v12H4z M9 7V5h6v2 M4 12h16',
  audit: 'M10 4a6 6 0 100 12 6 6 0 000-12z M15 15l5 5',
  hospital: 'M4 21V6l8-3 8 3v15z M12 8v6 M9 11h6',
  approval: 'M5 12l4 4 10-10',
  contact: 'M4 5h16v14H4z M4 7l8 6 8-6',
  mis: 'M5 20V10 M12 20V4 M19 20v-7',
  password: 'M6 11h12v9H6z M8 11V8a4 4 0 118 0v3 M12 15v2',
  logout: 'M9 4H5v16h4 M16 8l4 4-4 4 M20 12H9',
  bell: 'M6 9a6 6 0 0112 0c0 4.5 1.6 6 2.4 7.2.3.4 0 .8-.5.8H4.1c-.5 0-.8-.4-.5-.8C4.4 15 6 13.5 6 9z M10.3 19.5a2 2 0 003.4 0',
  search: 'M10 4a6 6 0 100 12 6 6 0 000-12z M15 15l5 5',
  menu: 'M4 7h16 M4 12h16 M4 17h16',
  up: 'M7 14l5-5 5 5',
  down: 'M7 10l5 5 5-5',
  check: 'M5 12l4 4 10-10',
  alert: 'M12 4l9 16H3z M12 10v4 M12 17h.01',
  download: 'M12 4v11 M7 10l5 5 5-5 M4 20h16',
  database: 'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3z M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6 M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
  chart: 'M4 20V4 M4 20h16 M8 16v-5 M12 16V8 M16 16v-3',
  file: 'M7 3h7l5 5v13H7z M14 3v5h5 M10 13h6 M10 17h6',
  calendar: 'M4 6h16v14H4z M4 10h16 M8 4v4 M16 4v4',
  arrowRight: 'M5 12h14 M13 6l6 6-6 6',
  sparkle: 'M12 3c.5 4.5 2.5 6.5 7 7-4.5.5-6.5 2.5-7 7-.5-4.5-2.5-6.5-7-7 4.5-.5 6.5-2.5 7-7z',
  close: 'M6 6l12 12 M18 6L6 18',
  info: 'M12 3a9 9 0 100 18 9 9 0 000-18z M12 8h.01 M12 11v5',
  notification: 'M6 9a6 6 0 0112 0c0 4.5 1.6 6 2.4 7.2.3.4 0 .8-.5.8H4.1c-.5 0-.8-.4-.5-.8C4.4 15 6 13.5 6 9z M10.3 19.5a2 2 0 003.4 0',
} as const

export type IconName = keyof typeof paths

type IconProps = {
  name: IconName
  size?: number
  strokeWidth?: number
}

export function Icon({ name, size = 20, strokeWidth = 1.8 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={paths[name]} />
    </svg>
  )
}
