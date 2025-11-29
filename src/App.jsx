
import Nav from './components/Nav'
import Hero from './components/Hero'
import Collection from './components/Collection'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-[var(--accent)] text-[var(--text-color)] font-poppins">
      <Nav />

      <main className="pt-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="relative mb-8">
            <div className="particles">
              <div className="particle p1" />
              <div className="particle p2" />
              <div className="particle p3" />
            </div>

            <Hero />
          </div>

          <Collection />
          <About />
          <Contact />
          <Footer />
        </div>
      </main>
    </div>
  )
}
