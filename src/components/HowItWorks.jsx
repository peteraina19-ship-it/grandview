import Reveal from './Reveal'

const principles = [
  { title: 'Beyond buildings', body: 'Real economic life happens in shops, farms, markets, delivery points and temporary locations—not only formal buildings.' },
  { title: 'Designed for constrained environments', body: 'Built to work where conventional addressing systems are incomplete or impractical.' },
  { title: 'Privacy-aware by design', body: 'Location intelligence without requiring unnecessary personal data exposure.' }
]

const steps = [
  { n: '01 / DISCOVER', t: 'Make places findable', b: 'Resolve descriptions and location references into usable geographic context, including spaces beyond traditional buildings.' },
  { n: '02 / VERIFY', t: 'Establish trusted presence', b: 'Support authorized, evidence-based verification of places, premises and their associations with economic activity.' },
  { n: '03 / CONNECT', t: 'Unlock economic value', b: 'Enable more precise delivery, business visibility, risk assessment and location-aware services through interoperable interfaces.' }
]

export default function HowItWorks() {
  return (
    <section className="section" id="how">
      <Reveal>
        <div className="section-label">How it works</div>
        <h2 className="section-title">Beyond buildings</h2>
        <p className="section-sub">Designed for constrained environments. Privacy-aware by design.</p>
      </Reveal>

      <div className="principles">
        {principles.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.08} className="principle">
            <h3>{p.title}</h3>
            <p>{p.body}</p>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <div className="section-label" style={{ marginTop: 24 }}>The missing layer</div>
        <h2 className="section-title">A building code is a start.<br />Geography goes further.</h2>
        <p className="section-sub">
          An address may identify a building. Real economic life happens in shops, farms,
          markets, delivery points, mobile workspaces and temporary locations. GCGC helps
          institutions connect these places to useful services—without requiring every place
          to fit a conventional street address.
        </p>
      </Reveal>

      <div className="steps">
        {steps.map((s, i) => (
          <Reveal key={s.n} delay={i * 0.1} className="step">
            <div className="step-num">{s.n}</div>
            <h3>{s.t}</h3>
            <p>{s.b}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
