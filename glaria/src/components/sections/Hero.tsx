import { ButtonLink } from '../ui/Button'
import { GlassPanel } from '../ui/GlassPanel'

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero__grid">
        <div>
          <h1 className="rise" style={{ '--i': 0 } as React.CSSProperties}>Learn anything, one clear step at a time.</h1>
          <p className="hero__lead rise" style={{ '--i': 1 } as React.CSSProperties}>
            Glaria is a tutor that explains, quizzes and keeps track of what you know, so every study session builds on the last.
          </p>
          <div className="hero__actions rise" style={{ '--i': 2 } as React.CSSProperties}>
            <ButtonLink variant="primary" href="#features">Start learning</ButtonLink>
            <ButtonLink href="#preview">See the tutor</ButtonLink>
          </div>
        </div>

        <GlassPanel id="preview" strong className="preview rise" style={{ '--i': 3 } as React.CSSProperties} aria-label="Sample tutor conversation">
          <div className="preview__bar">
            <span>Biology · Photosynthesis</span>
            <span className="tag">Design preview, not live</span>
          </div>
          <p className="bubble bubble--user">Why are leaves green if plants use sunlight?</p>
          <p className="bubble bubble--ai">
            Chlorophyll absorbs red and blue light best and reflects green, so green is the light your eyes receive. Want a two-question check on that?
          </p>
          <div className="glass preview__input" aria-hidden="true">
            <span>Ask Glaria anything</span>
            <span className="send">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </div>
        </GlassPanel>
      </div>
    </section>
  )
}
