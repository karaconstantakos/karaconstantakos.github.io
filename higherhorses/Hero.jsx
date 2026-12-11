/* Higher Horses marketing — Nav + Hero (responsive) */

function Nav() {
  const mob = useMobile();
  const links = ['Horses', 'The Ranch', 'About', 'Contact'];
  return (
    <nav style={{ ...MK.nav, padding: mob ? '14px 20px' : '18px 48px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'var(--slate-700)', border: '1.5px solid var(--clay-500)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, color: 'var(--bone-000)', letterSpacing: '-1px' }}>HH</div>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 22 }}>Higher Horses</span>
      </div>
      <div style={{ marginLeft: 'auto', display: 'flex', gap: 26, alignItems: 'center' }}>
        {!mob && links.map(l => <a key={l} style={MK.navLink} href={'#' + l.toLowerCase().replace(' ', '')}>{l}</a>)}
        <a style={MK.btn('primary')} href="#contact">Inquire</a>
      </div>
    </nav>
  );
}

function Hero() {
  const mob = useMobile();
  return (
    <header style={{ position: 'relative', background: 'var(--slate-800)', color: 'var(--bone-000)', overflow: 'hidden' }}>
      <div style={{ display: 'grid', gridTemplateColumns: mob ? '1fr' : '1.05fr 0.95fr', gap: mob ? 28 : 48, alignItems: 'center', maxWidth: 1180, margin: '0 auto', padding: mob ? '44px 20px 52px' : '88px 48px 96px' }}>
        <div>
          <div style={{ ...MK.eyebrow, color: 'var(--clay-300)' }}>Higher Horses LLC · Florida &amp; Colorado</div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: mob ? 44 : 70, lineHeight: 1.04, letterSpacing: '-0.025em', margin: '16px 0 0' }}>
            European sport horses,<br /><span style={{ fontStyle: 'italic', color: 'var(--clay-300)' }}>imported &amp; produced.</span>
          </h1>
          <p style={{ fontSize: mob ? 16.5 : 18, lineHeight: 1.6, color: 'rgba(246,241,231,0.82)', maxWidth: 470, marginTop: 20 }}>
            A private import &amp; sales program built on a simple idea: bring over good horses, produce them right, keep the records honest. Two so far — and a high-country ranch taking shape behind them.
          </p>
          <p style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: mob ? 21 : 23, lineHeight: 1.35, color: 'var(--clay-300)', maxWidth: 460, marginTop: 18 }}>
            “The higher you get, the higher you get.”
          </p>
          <div style={{ display: 'flex', gap: 12, marginTop: 28, alignItems: 'center', flexWrap: 'wrap' }}>
            <a style={MK.btn('accent')} href="#horses">Meet the horses</a>
            <a style={MK.btn('outline', true)} href="#theranch">The ranch</a>
          </div>
          <div style={{ marginTop: 20, fontFamily: 'var(--font-mono)', fontSize: 11.5, letterSpacing: '0.04em', color: 'rgba(246,241,231,0.6)' }}>
            ◦ Personal import &amp; sales · not currently accepting clients
          </div>
        </div>
        <div style={{ position: 'relative' }}>
          <image-slot id="hh-hero" style={{ display: 'block', width: '100%', height: mob ? 300 : 460 }} shape="rounded" radius="18" src="assets/grace-jumping.jpeg" placeholder="Drop a photo of Grace (golden-hour, warm tone)"></image-slot>
          <div style={{ position: 'absolute', bottom: 16, left: 16, background: 'rgba(31,48,56,0.8)', backdropFilter: 'blur(4px)', borderRadius: 10, padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ width: 7, height: 7, borderRadius: 999, background: 'var(--clay-400)' }}></span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--bone-000)' }}>GRACE · IMPORTED FROM EUROPE</span>
          </div>
        </div>
      </div>
    </header>
  );
}

Object.assign(window, { Nav, Hero });
