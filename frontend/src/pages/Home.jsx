import { useEffect, useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { getBooks, getStats } from '../api.js'
import FilterBar from '../components/FilterBar.jsx'
import BookCard  from '../components/BookCard.jsx'

export default function Home() {
  const navigate = useNavigate()
  const [books,   setBooks]   = useState([])
  const [stats,   setStats]   = useState(null)
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({})

  const fetchBooks = useCallback(async (f) => {
    setLoading(true)
    try {
      const { data } = await getBooks(f)
      setBooks(data)
    } catch {
      setBooks([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    getStats().then(r => setStats(r.data)).catch(() => {})
  }, [])

  useEffect(() => {
    fetchBooks(filters)
  }, [filters, fetchBooks])

  const handleFilters = (f) => setFilters(f)

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-3xl p-8 sm:p-12 text-white overflow-hidden">
        {/* Decorazione sfondo */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-4 right-8 w-48 h-48 rounded-full bg-white blur-3xl" />
          <div className="absolute bottom-0 left-12 w-32 h-32 rounded-full bg-indigo-300 blur-2xl" />
        </div>

        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-1.5 text-sm font-medium mb-4">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Liceo San Tomaso — Libri usati
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight mb-3">
            Trova o vendi libri<br />scolastici usati
          </h1>
          <p className="text-indigo-200 text-base sm:text-lg mb-6">
            Il mercato dei libri usati per gli studenti del Liceo San Tomaso.
            Risparmia denaro, aiuta i tuoi compagni e riduci gli sprechi.
          </p>

          <div className="flex flex-wrap gap-3">
            <button onClick={() => navigate('/vendi')} className="bg-white text-indigo-700 hover:bg-indigo-50 font-semibold px-6 py-3 rounded-xl transition-colors shadow-sm">
              Vendi un libro →
            </button>
            <a href="#lista" className="border border-white/40 hover:border-white text-white font-semibold px-6 py-3 rounded-xl transition-colors">
              Sfoglia annunci
            </a>
          </div>
        </div>

        {/* Stats */}
        {stats && (
          <div className="relative z-10 mt-8 flex flex-wrap gap-4 sm:gap-8">
            <Stat n={stats.available} label="Libri disponibili" />
            <Stat n={stats.sold}      label="Scambi completati" />
            <Stat n={stats.total}     label="Annunci totali" />
          </div>
        )}
      </section>

      {/* Come funziona */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { icon: '📖', step: '1', title: 'Sfoglia gli annunci', desc: 'Cerca per materia, anno e indirizzo per trovare il libro che ti serve.' },
          { icon: '📞', step: '2', title: 'Contatta il venditore', desc: 'Scrivi o chiama direttamente il compagno che vende il libro.' },
          { icon: '🤝', step: '3', title: 'Accordati e scambia', desc: 'Incontravi a scuola e concludi lo scambio in totale sicurezza.' }
        ].map(({ icon, step, title, desc }) => (
          <div key={step} className="bg-white rounded-2xl p-5 ring-1 ring-slate-100 flex gap-4 items-start">
            <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-xl shrink-0">{icon}</div>
            <div>
              <div className="text-xs font-bold text-indigo-500 mb-0.5">STEP {step}</div>
              <div className="font-bold text-slate-800 text-sm mb-1">{title}</div>
              <div className="text-xs text-slate-500 leading-relaxed">{desc}</div>
            </div>
          </div>
        ))}
      </section>

      {/* Filtri e lista */}
      <section id="lista" className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-extrabold text-slate-800">Annunci disponibili</h2>
          {!loading && (
            <span className="text-sm text-slate-500">
              {books.length} {books.length === 1 ? 'risultato' : 'risultati'}
            </span>
          )}
        </div>

        <FilterBar filters={filters} onChange={handleFilters} />

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="card h-56 animate-pulse bg-slate-100" />
            ))}
          </div>
        ) : books.length === 0 ? (
          <EmptyState onReset={() => setFilters({})} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {books.map(b => <BookCard key={b.id} book={b} />)}
          </div>
        )}
      </section>
    </div>
  )
}

function Stat({ n, label }) {
  return (
    <div>
      <div className="text-2xl font-extrabold">{n}</div>
      <div className="text-indigo-300 text-sm">{label}</div>
    </div>
  )
}

function EmptyState({ onReset }) {
  return (
    <div className="card py-16 flex flex-col items-center text-center gap-4 px-6">
      <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center text-3xl">📚</div>
      <div>
        <p className="font-bold text-slate-700 text-lg">Nessun libro trovato</p>
        <p className="text-slate-500 text-sm mt-1">Prova a modificare i filtri o pubblica tu il primo annuncio!</p>
      </div>
      <div className="flex gap-3 flex-wrap justify-center">
        <button onClick={onReset} className="btn-secondary text-sm">Rimuovi filtri</button>
        <a href="/vendi" className="btn-primary text-sm">Pubblica un annuncio</a>
      </div>
    </div>
  )
}
