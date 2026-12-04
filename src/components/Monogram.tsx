type Props = { className?: string };

/** Typographic YH monogram, drawn as paths so it renders identically everywhere. */
export function Monogram({ className }: Props) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect x="0.75" y="0.75" width="62.5" height="62.5" rx="14" fill="#100B19" stroke="rgba(168,85,247,.45)" strokeWidth="1.5" />
      <path d="M14 18l8.5 13V46h5.2V31L36 18h-5.8l-5.1 8.4L20 18z" fill="#F5F3FF" />
      <path d="M38 18h5.2v11.2h7.6V18H56v28h-5.2V34.2h-7.6V46H38z" fill="#C084FC" />
    </svg>
  );
}
