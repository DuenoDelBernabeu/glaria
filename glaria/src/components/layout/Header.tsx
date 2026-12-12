import { GlassPanel } from '../ui/GlassPanel'
import { ButtonLink } from '../ui/Button'
import { Logo } from '../ui/Logo'
import { ThemeToggle } from '../ui/ThemeToggle'

type Props = { theme: 'light' | 'dark'; onToggleTheme: () => void }

export function Header({ theme, onToggleTheme }: Props) {
  return (
    <header className="site-header">
      <div className="container">
        <GlassPanel as="nav" className="nav" aria-label="Main">
          <Logo />
          <div className="nav__links">
            <a href="#features">What you can do</a>
            <a href="#preview">The tutor</a>
          </div>
          <div className="nav__actions">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <ButtonLink variant="primary" className="nav__cta" href="#features">Start learning</ButtonLink>
          </div>
        </GlassPanel>
      </div>
    </header>
  )
}
