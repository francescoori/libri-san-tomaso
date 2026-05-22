import { Routes, Route } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home   from './pages/Home.jsx'
import Vendi  from './pages/Vendi.jsx'
import Libro  from './pages/Libro.jsx'

export default function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/"          element={<Home />} />
          <Route path="/vendi"     element={<Vendi />} />
          <Route path="/libro/:id" element={<Libro />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
