import { Preloader } from './components/Preloader'
import { Nav } from './components/Nav'
import { Home } from './pages/Home'
import { Footer } from './components/Footer'

export function App() {
  return (
    <>
      <Preloader />
      <Nav />
      <main>
        <Home />
      </main>
      <Footer />
    </>
  )
}