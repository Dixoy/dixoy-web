export default function ChristmasBells({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 60 52" fill="none" aria-hidden="true" focusable="false">
      <g transform="rotate(23 37 26)">
        <path d="M37 13c-6 0-9 4-9 10v6l-4 6h26l-4-6v-6c0-6-3-10-9-10Z" fill="#d49934" stroke="#71390f" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M25 35h24M34 38a3 3 0 0 0 6 0" stroke="#ffdc86" strokeWidth="2.5" strokeLinecap="round" />
      </g>
      <g transform="rotate(-24 22 27)">
        <path d="M22 13c-6 0-9 4-9 10v6l-4 6h26l-4-6v-6c0-6-3-10-9-10Z" fill="#ffd476" stroke="#71390f" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M10 35h24M19 38a3 3 0 0 0 6 0" stroke="#efab3e" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M17 24c0-4 1-6 3-7" stroke="#fff4d1" strokeWidth="2" strokeLinecap="round" />
      </g>
      <path d="M30 12C25 4 16 4 18 9c1 3 7 2 12 3Zm0 0c5-8 14-8 12-3-1 3-7 2-12 3Z" fill="#e55366" stroke="#7f2435" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="m29 12-5 8m7-8 6 8" stroke="#d84457" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="30" cy="12" r="2.3" fill="#af263b" />
      <path d="M6 16v6m-3-3h6m43-9v8m-4-4h8" stroke="#ffedb5" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}
