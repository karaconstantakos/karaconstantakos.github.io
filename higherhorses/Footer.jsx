/* Higher Horses marketing — Services + Contact/Footer */

function About() {
  const mob = useMobile();
  const cards = [
    { icon: 'plane', t: 'Sourced in Europe', d: 'Horses selected abroad with a clear eye — quality, temperament, and scope over flash.' },
    { icon: 'clipboard-list', t: 'Produced at home', d: 'Brought along patiently in Florida and Colorado, with soundness and records kept honest.' },
    { icon: 'tag', t: 'Sold selectively', d: 'A private program, not a sales barn. Right horse, right home — only when it fits.' },
  ];
  return (
    <section id="about" style={{ ...MK.section, padding: mob ? '56px 20px' : '96px 48px' }}>
      <div style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto 48px' }}>
        <div style={MK.eyebrow}>How it works</div>
        <h2 style={{ ...MK.h2, fontSize: mob ? 34 : 48 }}>A personal import program.</h2>
        <p style={{ ...MK.lead, marginTop: 14 }}>Higher Horses imports and produces European sport horses for our own string and the occasional sale. We are <strong style={{ color: 'var(--fg1)', fontStyle: 'normal', fontWeight: 600 }}>not currently accepting clients</strong> — this page is a window in, not a storefront.</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: mob ? '1fr' : 'repeat(3,1fr)', gap: 22 }}>
        {cards.map((c, i) => (
          <div key={i} style={{ background: 'var(--bg-raised)', border: '1px solid var(--line)', borderRadius: 16, padding: '28px 26px', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ width: 48, height: 48, borderRadius: 12, background: 'var(--slate-050)', border: '1px solid var(--slate-100)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--slate-700)' }}>
              <Icon name={c.icon} size={24} />
            </div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 25, margin: '18px 0 0' }}>{c.t}</h3>
            <p style={{ fontSize: 15, lineHeight: 1.6, color: 'var(--fg2)', marginTop: 10 }}>{c.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const mob = useMobile();
  return (
    <section id="contact" style={{ background: 'var(--bone-200)' }}>
      <div style={{ maxWidth: 1120, margin: '0 auto', padding: mob ? '56px 20px' : '88px 48px', display: 'grid', gridTemplateColumns: mob ? '1fr' : '1fr 1fr', gap: mob ? 28 : 56, alignItems: 'center' }}>
        <div>
          <div style={MK.eyebrow}>Get in touch</div>
          <h2 style={{ ...MK.h2, fontSize: mob ? 34 : 48 }}>Say hello.</h2>
          <div style={MK.rule}></div>
          <p style={MK.body}>We’re not taking sales clients right now — but we’re always glad to talk horses, imports, or the Ridgway ranch as it comes together. Drop a line.</p>
          <div style={{ marginTop: 22, fontFamily: 'var(--font-mono)', fontSize: 14, color: 'var(--clay-600)' }}>higherhorsesllc@gmail.com</div>
        </div>
        <div style={{ background: 'var(--bg-raised)', border: '1px solid var(--line)', borderRadius: 16, padding: 26, boxShadow: 'var(--shadow-md)' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', gap: 12 }}>
              <Field label="Name" value="" ph="Jane Rider" />
              <Field label="Email" value="" ph="you@email.com" />
            </div>
            <Field label="About" value="" ph="Imports, the Ridgway ranch, or just to say hello…" />
            <a style={{ ...MK.btn('primary'), justifyContent: 'center', marginTop: 4 }} href="#contact">Send note</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, value, ph }) {
  return (
    <div style={{ flex: 1 }}>
      <label style={{ display: 'block', fontWeight: 600, fontSize: 12, color: 'var(--fg2)', marginBottom: 6, letterSpacing: '0.02em' }}>{label}</label>
      <input defaultValue={value} placeholder={ph} style={{ width: '100%', boxSizing: 'border-box', fontFamily: 'var(--font-sans)', fontSize: 14, color: 'var(--fg1)', background: 'var(--bg-raised)', border: '1px solid var(--line-strong)', borderRadius: 8, padding: '11px 12px' }} />
    </div>
  );
}

function Footer() {
  return (
    <footer style={{ background: 'var(--slate-900)', color: 'rgba(246,241,231,0.7)', padding: '36px 24px', display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
      <div style={{ width: 30, height: 30, borderRadius: '50%', background: 'var(--slate-700)', border: '1.5px solid var(--clay-500)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 13, color: 'var(--bone-000)', letterSpacing: '-1px' }}>HH</div>
      <span style={{ fontFamily: 'var(--font-display)', fontSize: 18, color: 'var(--bone-000)' }}>Higher Horses LLC</span>
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, letterSpacing: '0.08em' }}>FLORIDA · COLORADO</span>
      <span style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 15, color: 'var(--clay-300)' }}>“The higher you get, the higher you get.”</span>
      <span style={{ marginLeft: 'auto', fontSize: 12.5 }}>© 2026 Higher Horses LLC. All rights reserved.</span>
    </footer>
  );
}

Object.assign(window, { About, Contact, Footer });
