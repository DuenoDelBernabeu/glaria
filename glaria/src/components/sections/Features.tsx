import type { ReactNode } from 'react'
import { GlassPanel } from '../ui/GlassPanel'

type Feature = { title: string; text: string; icon: ReactNode; phase: string }

const p = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

const FEATURES: Feature[] = [
  { title: 'An AI tutor that talks it through', text: 'Ask in your own words and follow up until it clicks.', phase: 'Coming soon',
    icon: <svg viewBox="0 0 24 24" {...p}><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" /></svg> },
  { title: 'Search with answers, meanings and images', text: 'Get a direct answer first, then the words, pictures and videos behind it.', phase: 'Coming soon',
    icon: <svg viewBox="0 0 24 24" {...p}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg> },
  { title: 'Notes and flashcards', text: 'Turn what you read into cards you can revisit.', phase: 'Coming soon',
    icon: <svg viewBox="0 0 24 24" {...p}><rect x="4" y="5" width="16" height="14" rx="3" /><path d="M8 10h8M8 14h5" /></svg> },
  { title: 'Quizzes and a study planner', text: 'Practise what is shaky and plan the week ahead.', phase: 'Coming soon',
    icon: <svg viewBox="0 0 24 24" {...p}><rect x="4" y="5" width="16" height="15" rx="3" /><path d="M8 3v4M16 3v4M4 10h16" /></svg> },
  { title: 'Progress you can see', text: 'A dashboard of streaks, topics and growth.', phase: 'Coming soon',
    icon: <svg viewBox="0 0 24 24" {...p}><path d="M4 19V9M10 19V5M16 19v-7M22 19H2" /></svg> },
  { title: 'Science labs, space and play', text: 'Fly through the Solar System, study the James Webb Space Telescope, then take a break with educational and sports games.', phase: 'Coming soon',
    icon: <svg viewBox="0 0 24 24" {...p}><circle cx="12" cy="12" r="3" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-25 12 12)" /></svg> },
]

export function Features() {
  return (
    <section className="section" id="features">
      <div className="container">
        <div className="section__head">
          <h2>Everything you study with, in one place.</h2>
          <p>Glaria is being built in stages. These are the parts that are on the way.</p>
        </div>
        <div className="bento">
          {FEATURES.map((f) => (
            <GlassPanel as="article" interactive className="feature" key={f.title}>
              <div className="feature__icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
              <span className="tag">{f.phase}</span>
            </GlassPanel>
          ))}
        </div>
      </div>
    </section>
  )
}
