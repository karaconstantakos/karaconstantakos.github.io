/* Higher Horses marketing site — shared styles (tokens-driven) */
const MK = {
  page: { fontFamily: 'var(--font-sans)', color: 'var(--fg1)', background: 'var(--bg)', overflowX: 'hidden' },
  // nav
  nav: {
    position: 'sticky', top: 0, zIndex: 40, display: 'flex', alignItems: 'center',
    padding: '18px 48px', gap: 28, background: 'rgba(244,239,227,0.82)',
    backdropFilter: 'blur(8px)', borderBottom: '1px solid var(--line)',
  },
  navLink: { fontSize: 14, fontWeight: 600, color: 'var(--fg2)', cursor: 'pointer', textDecoration: 'none', whiteSpace: 'nowrap' },
  // sections
  section: { padding: '96px 48px', maxWidth: 1120, margin: '0 auto' },
  eyebrow: {
    fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: 12,
    letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--accent)',
  },
  h2: { fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 48, lineHeight: 1.08, letterSpacing: '-0.02em', color: 'var(--fg1)', margin: '14px 0 0' },
  lead: { fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 400, fontSize: 22, lineHeight: 1.45, color: 'var(--fg2)' },
  body: { fontSize: 16.5, lineHeight: 1.65, color: 'var(--fg2)' },
  rule: { width: 56, height: 2, background: 'var(--brass-500)', margin: '20px 0' },
  btn: (variant, dark) => {
    const base = { fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: 15, borderRadius: 9, padding: '13px 24px', border: '1px solid transparent', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 9, transition: 'all 140ms var(--ease-out)', textDecoration: 'none', whiteSpace: 'nowrap' };
    if (variant === 'accent') return { ...base, background: 'var(--brass-500)', color: 'var(--bone-000)' };
    if (variant === 'outline') return { ...base, background: 'transparent', color: dark ? 'var(--bone-000)' : 'var(--pine-700)', borderColor: dark ? 'rgba(244,239,227,0.4)' : 'var(--pine-300)' };
    return { ...base, background: 'var(--pine-700)', color: 'var(--bone-000)' };
  },
};
window.MK = MK;
