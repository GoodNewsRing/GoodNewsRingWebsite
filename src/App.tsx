import Nav from './components/Nav'
import Hero from './sections/Hero'
import Features from './sections/Features'
import Showcase from './sections/Showcase'
import Architecture from './sections/Architecture'
import Footer from './sections/Footer'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Features />
        <Showcase />
        <Architecture />
      </main>
      <Footer />
    </>
  )
}
