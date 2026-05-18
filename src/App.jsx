import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Characters from './pages/Characters'
import FilterBySpecies from './pages/FilterBySpecies'
import NotFound from './pages/NotFound'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/characters" element={<Characters />} />
          <Route path="/filter" element={<FilterBySpecies />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer style={{
        textAlign: 'center',
        padding: '1.25rem',
        color: 'var(--color-text-muted)',
        fontSize: '0.85rem',
        borderTop: '1px solid var(--color-border)',
        background: 'var(--color-nav)',
      }}>
        🛸 Rick & Morty Explorador — Datos de{' '}
        <a
          href="https://rickandmortyapi.com"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: 'var(--color-primary)' }}
        >
          rickandmortyapi.com
        </a>
      </footer>
    </BrowserRouter>
  )
}

export default App
