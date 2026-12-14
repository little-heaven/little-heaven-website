const paths = {
  baby: <><circle cx="12" cy="10" r="5" /><path d="M9.5 10h.01M14.5 10h.01M10 12.5q2 1.5 4 0M5 21c1-4 4-5 7-5s6 1 7 5" /></>,
  mom: <><circle cx="9" cy="7" r="3" /><path d="M3 21c0-4 3-6 6-6s6 2 6 6" /><circle cx="18" cy="14" r="2" /><path d="M15.5 21c.3-2 1.2-3 2.5-3s2.200 1 2.500 3" /></>,
  water: <><path d="M12 3s6 6 6 10a6 6 0 0 1-12 0c0-4 6-10 6-10Z" /><path d="M9 14a3 3 0 0 0 3 3" /></>,
  leaf: <><path d="M5 19C5 9 11 4 20 4c0 9-5 15-15 15Z" /><path d="M5 19 13 11" /></>,
  doctor: <><path d="M6 3v6a4 4 0 0 0 8 0V3" /><path d="M10 13v3a4 4 0 0 0 8 0v-1" /><circle cx="18" cy="12" r="2" /></>,
  shield: <><path d="M12 3 4 6v6c0 5 3.500 8 8 9 4.500-1 8-4 8-9V6l-8-3Z" /><path d="m9 12 2 2 4-4" /></>,
  cap: <><path d="m2 9 10-5 10 5-10 5L2 9Z" /><path d="M6 11.500V16c3 2 9 2 12 0v-4.500" /></>,
  swap: <><path d="M4 8h14l-3-3M20 16H6l3 3" /></>,
  chat: <><path d="M4 5h16v11H9l-5 4V5Z" /></>,
  heart: <path d="M12 20s-8-4.800-8-10.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 8 2.500C20 15.200 12 20 12 20Z" />,
  spark: <path d="M12 3l1.800 5.200L19 10l-5.200 1.800L12 17l-1.800-5.200L5 10l5.200-1.800L12 3Z" />,
  palette: <><path d="M12 3a9 9 0 1 0 0 18c1.500 0 2-1 1.500-2s0-2 1.500-2h2a4 4 0 0 0 4-4c0-5-4.500-10-9-10Z" /><circle cx="8" cy="11" r="1" /><circle cx="12" cy="7.500" r="1" /><circle cx="16" cy="11" r="1" /></>,
  book: <><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5Z" /><path d="M4 19a2 2 0 0 1 2-2h13" /></>,
  users: <><circle cx="9" cy="8" r="3" /><path d="M3 20c0-4 3-6 6-6s6 2 6 6" /><circle cx="17" cy="9" r="2.500" /><path d="M16 14c3 0 5 2 5 6" /></>,
  gift: <><rect x="4" y="9" width="16" height="11" rx="1" /><path d="M3 9h18v-3H3zM12 6v14M12 6c-2-4-6-3-5 0M12 6c2-4 6-3 5 0" /></>,
  ball: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></>,
  check: <path d="m5 12 5 5 9-10" />,
  plus: <path d="M12 5v14M5 12h14" />,
  whatsapp: <><path d="M4 20l1.200-4A8 8 0 1 1 8.200 19L4 20Z" /></>,
};

export default function Icon({ name, size = 28, stroke = 1.6 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}
