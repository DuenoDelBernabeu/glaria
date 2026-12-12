import { ButtonLink } from '../ui/Button'
import { GlassPanel } from '../ui/GlassPanel'

export function Cta() {
  return (
    <section className="section">
      <div className="container">
        <GlassPanel strong className="cta">
          <h2>Study that feels calm, not crowded.</h2>
          <p>Student accounts open in an upcoming phase. For now, explore the design and switch themes.</p>
          <ButtonLink variant="primary" href="#top">Back to top</ButtonLink>
        </GlassPanel>
      </div>
    </section>
  )
}
