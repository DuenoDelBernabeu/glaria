import { Ambient } from './components/layout/Ambient'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/sections/Hero'
import { Features } from './components/sections/Features'
import { Cta } from './components/sections/Cta'
import { useTheme } from './hooks/useTheme'

export default function App() {
  const { theme, toggle } = useTheme()
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Ambient />
      <Header theme={theme} onToggleTheme={toggle} />
      <main id="main">
        <Hero />
        <Features />
        <Cta />
      </main>
      <Footer />
    </>
  )
}
