import Reveal from './Reveal'

export default function PilotCTA() {
  return (
    <section className="closing" id="pilot">
      <Reveal>
        <div className="section-label" style={{ textAlign: 'center' }}>Prove value before scale</div>
        <h2>Start with one place.<br />Demonstrate what changes.</h2>
        <p>
          GCGC Ltd welcomes focused discussions with organisations seeking better geographic
          resolution, verified business locations and practical location intelligence. A pilot
          should have a defined use case and measurable outcome.
        </p>
        <a href="#" className="btn btn-primary">Discuss a pilot ↗</a>
      </Reveal>
    </section>
  )
}
