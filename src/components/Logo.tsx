// Two overlapping speech bubbles (dialect -> standard) with the Bangla letter অ.
export function LogoIcon({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="var(--g)" />
      <path d="M10 14h30a6 6 0 0 1 6 6v14a6 6 0 0 1-6 6H26l-8 7v-7h-8a6 6 0 0 1-6-6V20a6 6 0 0 1 6-6z" fill="var(--onG)" />
      <path d="M26 22h24a6 6 0 0 1 6 6v12a6 6 0 0 1-6 6h-6v6l-8-6H26a6 6 0 0 1-6-6V28a6 6 0 0 1 6-6z" fill="var(--sg)" opacity=".9" />
      <text x="17" y="34" fontSize="20" fontWeight="700" fill="var(--g)" fontFamily="Hind Siliguri,sans-serif">অ</text>
    </svg>
  )
}
export default function Logo() { return <span className="logo"><LogoIcon />EmoDialect-Trans</span> }
