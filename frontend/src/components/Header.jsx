import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()

  const navClass = ({ isActive }) =>
    isActive
      ? 'font-semibold text-indigo-600 border-b-2 border-indigo-600 pb-0.5'
      : 'text-slate-600 hover:text-indigo-600 transition-colors font-medium'

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 select-none" onClick={() => setMenuOpen(false)}>
            <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center shadow-sm">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <div className="leading-tight">
              <div className="font-bold text-slate-800 text-sm sm:text-base">LibriSanTomaso</div>
              <div className="text-xs text-slate-500 hidden sm:block">Libri usati · Liceo San Tomaso</div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            <NavLink to="/"      end className={navClass}>Sfoglia Libri</NavLink>
            <NavLink to="/vendi"     className={navClass}>Vendi un Libro</NavLink>
          </nav>

          {/* CTA desktop */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => navigate('/vendi')}
              className="btn-primary text-sm"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              Pubblica annuncio
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors"
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Menu"
          >
            {menuOpen
              ? <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
              : <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" /></svg>
            }
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-slate-100 py-4 flex flex-col gap-4">
            <NavLink to="/"      end className={navClass} onClick={() => setMenuOpen(false)}>Sfoglia Libri</NavLink>
            <NavLink to="/vendi"     className={navClass} onClick={() => setMenuOpen(false)}>Vendi un Libro</NavLink>
            <button
              onClick={() => { navigate('/vendi'); setMenuOpen(false) }}
              className="btn-primary text-sm w-full justify-center"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              Pubblica annuncio
            </button>
          </div>
        )}
      </div>
    </header>
  )
}
