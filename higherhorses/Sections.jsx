/* Higher Horses marketing — The Horses (the imports) + The Ranch sections (responsive) */

function HorseCard({ src, name, role, blurb, flip }) {
  const mob = useMobile();
  const img = (
    <image-slot id={'hh-' + name.toLowerCase().replace(/[^a-z]/g, '')} style={{ display: 'block', width: '100%', height: mob ? 260 : 340 }} shape="rounded" radius="16" src={src} placeholder={name}></image-slot>
  );
  const text = (
    <div>
      <div style={MK.eyebrow}>{role}</div>
      <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: mob ? 32 : 40, lineHeight: 1.05, letterSpacing: '-0.02em', color: 'var(--fg1)', margin: '8px 0 0' }}>{name}</h3>
      <div style={{ ...MK.rule, margin: '16px 0' }}></div>
      <p style={MK.body}>{blurb}</p>
    </div>
  );
  return (
    <div style={{ display: 'grid', gridTemplateColumns: mob ? '1fr' : '1fr 1fr', gap: mob ? 22 : 48, alignItems: 'center' }}>
      {mob ? <>{img}{text}</> : (flip ? <>{text}{img}</> : <>{img}{text}</>)}
    </div>
  );
}

function TheHorses() {
  const mob = useMobile();
  return (
    <section id="horses" style={{ ...MK.section, padding: mob ? '56px 20px' : '96px 48px' }}>
      <div style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto 56px' }}>
        <div style={MK.eyebrow}>The string</div>
        <h2 style={{ ...MK.h2, fontSize: mob ? 34 : 48 }}>Two imports, so far.</h2>
        <p style={{ ...MK.lead, marginTop: 14 }}>Each one brought over from Europe, produced patiently, and kept on honest records. This is a personal program — quality over quantity.</p>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: mob ? 48 : 64 }}>
        <HorseCard
          src="assets/eclips.jpeg"
          name="Eclips RWL"
          role="The first import"
          blurb="The horse that started it. Eclips RWL came over first and set the template for everything that followed — careful selection abroad, steady production at home, and a standard the whole operation still measures against."
        />
        <HorseCard
          flip
          src="assets/grace-jumping.jpeg"
          name="Grace"
          role="The second import"
          blurb="A dark bay mare with more heart than height, jumping the Florida winter circuit. Grace is the current chapter — and the face you’ll see most around Higher Horses."
        />
      </div>
    </section>
  );
}

function RanchProgress({ mob }) {
  const stages = [
    { n: '01', src: 'assets/ridgway-land.jpg', t: 'The valley floor', d: 'Thirty-five acres of sage flat, staked out under the Sneffels range.' },
    { n: '02', src: 'assets/ridgway-framed.jpg', t: 'Framed up', d: 'Two stories and a steep mountain roofline, sheathed and weather-tight.' },
    { n: '03', src: 'assets/ridgway-interior.jpg', t: 'Room with a view', d: 'Every opening framed on the San Juans — the whole reason to build here.' },
  ];
  return (
    <div style={{ marginTop: mob ? 44 : 72 }}>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: mob ? 22 : 30 }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: mob ? 26 : 34, color: 'var(--bone-000)', margin: 0 }}>The build, so far</h3>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, letterSpacing: '0.04em', color: 'var(--clay-300)' }}>Spring 2026 · Ridgway, CO</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: mob ? '1fr' : 'repeat(3,1fr)', gap: mob ? 18 : 22 }}>
        {stages.map((s, i) => (
          <div key={i} style={{ position: 'relative' }}>
            <div style={{ position: 'relative', borderRadius: 14, overflow: 'hidden', border: '1px solid var(--line-on-dark)' }}>
              <img src={s.src} alt={s.t} style={{ display: 'block', width: '100%', height: mob ? 220 : 240, objectFit: 'cover' }} />
              <span style={{ position: 'absolute', top: 12, left: 12, fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 600, letterSpacing: '0.04em', color: 'var(--bone-000)', background: 'rgba(31,41,51,0.66)', backdropFilter: 'blur(3px)', border: '1px solid rgba(246,241,231,0.22)', borderRadius: 999, padding: '4px 11px' }}>{s.n}</span>
            </div>
            <h4 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 21, color: 'var(--bone-000)', margin: '14px 0 0' }}>{s.t}</h4>
            <p style={{ fontSize: 13.5, lineHeight: 1.55, color: 'rgba(246,241,231,0.72)', margin: '5px 0 0' }}>{s.d}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function RanchRenderings({ mob }) {
  const slots = [
    { id: 'hh-render-1', t: 'The exterior', d: 'Board-and-batten, steep gables, a porch aimed at the range.' },
    { id: 'hh-render-2', t: 'The great room', d: 'Vaulted ceilings, big glass, the valley pulled indoors.' },
    { id: 'hh-render-3', t: 'The setting', d: 'Sited low on the thirty-five acres, mountains behind.' },
  ];
  return (
    <div style={{ marginTop: mob ? 44 : 72 }}>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: mob ? 22 : 30 }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: mob ? 26 : 34, color: 'var(--bone-000)', margin: 0 }}>What it becomes</h3>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, letterSpacing: '0.04em', color: 'var(--clay-300)' }}>Renderings · coming in December</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: mob ? '1fr' : 'repeat(3,1fr)', gap: mob ? 18 : 22 }}>
        {slots.map((s, i) => (
          <div key={i}>
            <div style={{ height: mob ? 220 : 240, borderRadius: 14, border: '1.5px dashed rgba(246,241,231,0.28)', background: 'rgba(246,241,231,0.04)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, textAlign: 'center', padding: 16 }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(246,241,231,0.55)' }}>Rendering</span>
              <span style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 26, color: 'var(--clay-300)' }}>Coming in December</span>
            </div>
            <h4 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 21, color: 'var(--bone-000)', margin: '14px 0 0' }}>{s.t}</h4>
            <p style={{ fontSize: 13.5, lineHeight: 1.55, color: 'rgba(246,241,231,0.72)', margin: '5px 0 0' }}>{s.d}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function TheRanch() {
  const mob = useMobile();
  const offerings = [
    { icon: 'bed-double', t: 'Stay', d: 'A high-country Airbnb under the Sneffels range — wake up to the San Juans.' },
    { icon: 'party-popper', t: 'Celebrate', d: 'A wedding & events venue with the mountains as the backdrop. And more to come.' },
    { icon: 'tractor', t: 'Retire', d: 'Down the road: a quiet place to board your horse for a well-earned retirement.' },
  ];
  return (
    <section id="theranch" style={{ background: 'var(--slate-800)', color: 'var(--bone-000)' }}>
      <div style={{ maxWidth: 1120, margin: '0 auto', padding: mob ? '56px 20px' : '96px 48px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: mob ? '1fr' : '1fr 1fr', gap: mob ? 28 : 56, alignItems: 'center' }}>
          <div>
            <div style={{ ...MK.eyebrow, color: 'var(--clay-300)' }}>In development · Ridgway, Colorado</div>
            <h2 style={{ ...MK.h2, color: 'var(--bone-000)', fontSize: mob ? 34 : 48 }}>Thirty-five acres, becoming a ranch.</h2>
            <div style={MK.rule}></div>
            <p style={{ ...MK.body, color: 'rgba(246,241,231,0.82)' }}>
              We’re developing our land in the San Juan Mountains into something bigger than a barn. The plan: a place to stay, a place to celebrate, and — in time — a quiet home for horses in retirement.
            </p>
            <div style={{ display: 'flex', gap: mob ? 28 : 40, marginTop: 30 }}>
              {[['35', 'Acres'], ['7,000ft', 'Elevation'], ['CO', 'Ridgway']].map(([n, l], i) => (
                <div key={i}>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 34, color: 'var(--clay-300)', lineHeight: 1, whiteSpace: 'nowrap' }}>{n}</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'rgba(246,241,231,0.6)', marginTop: 6 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
          <image-slot id="hh-land" style={{ display: 'block', width: '100%', height: mob ? 260 : 400 }} shape="rounded" radius="18" src="assets/ridgway-land.jpg" placeholder="Drop a photo of the Ridgway land / San Juans"></image-slot>
        </div>

        <RanchProgress mob={mob} />

        <RanchRenderings mob={mob} />

        <div style={{ display: 'grid', gridTemplateColumns: mob ? '1fr' : 'repeat(3,1fr)', gap: 22, marginTop: mob ? 40 : 56 }}>
          {offerings.map((c, i) => (
            <div key={i} style={{ background: 'rgba(246,241,231,0.05)', border: '1px solid var(--line-on-dark)', borderRadius: 16, padding: '26px 24px' }}>
              <div style={{ width: 44, height: 44, borderRadius: 11, background: 'rgba(194,100,63,0.16)', border: '1px solid rgba(216,160,122,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--clay-300)' }}>
                <Icon name={c.icon} size={22} />
              </div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 24, margin: '16px 0 0', color: 'var(--bone-000)' }}>{c.t}</h3>
              <p style={{ fontSize: 14.5, lineHeight: 1.6, color: 'rgba(246,241,231,0.75)', marginTop: 8 }}>{c.d}</p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 28, fontFamily: 'var(--font-mono)', fontSize: 11.5, letterSpacing: '0.04em', color: 'rgba(246,241,231,0.55)', textAlign: 'center' }}>
          ◦ Coming soon — follow along as the ranch takes shape
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { TheHorses, TheRanch });
