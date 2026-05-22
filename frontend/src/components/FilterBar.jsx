import { useEffect, useState } from 'react'
import { CURRICULA, CLASS_YEARS, CONDITIONS, SUBJECTS, ALL_SUBJECTS } from '../data/constants.js'

export default function FilterBar({ filters, onChange }) {
  const [search, setSearch] = useState(filters.q || '')

  // Debounce ricerca testo
  useEffect(() => {
    const t = setTimeout(() => onChange({ ...filters, q: search }), 350)
    return () => clearTimeout(t)
  }, [search])

  const set = (key, value) => onChange({ ...filters, [key]: value, ...(key === 'curriculum' ? { subject: '' } : {}) })

  const subjectList = filters.curriculum
    ? SUBJECTS[filters.curriculum]
    : ALL_SUBJECTS

  const activeCount = [filters.curriculum, filters.class_year, filters.subject, filters.condition, filters.q]
    .filter(Boolean).length

  return (
    <div className="bg-white rounded-2xl shadow-sm ring-1 ring-slate-100 p-4 sm:p-5 space-y-4">

      {/* Ricerca */}
      <div className="relative">
        <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none"
          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0" />
        </svg>
        <input
          type="search"
          placeholder="Cerca titolo, autore, materia…"
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="input pl-10"
        />
      </div>

      {/* Filtri a griglia */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">

        {/* Indirizzo */}
        <div className="relative">
          <select
            value={filters.curriculum || ''}
            onChange={e => set('curriculum', e.target.value)}
            className="select pr-8"
          >
            <option value="">Tutti gli indirizzi</option>
            {CURRICULA.map(c => (
              <option key={c.value} value={c.value}>{c.short} – {c.label}</option>
            ))}
          </select>
          <ChevronIcon />
        </div>

        {/* Anno */}
        <div className="relative">
          <select
            value={filters.class_year || ''}
            onChange={e => set('class_year', e.target.value)}
            className="select pr-8"
          >
            <option value="">Tutti gli anni</option>
            {CLASS_YEARS.map(y => (
              <option key={y.value} value={y.value}>{y.label}</option>
            ))}
          </select>
          <ChevronIcon />
        </div>

        {/* Materia */}
        <div className="relative">
          <select
            value={filters.subject || ''}
            onChange={e => set('subject', e.target.value)}
            className="select pr-8"
          >
            <option value="">Tutte le materie</option>
            {subjectList.map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <ChevronIcon />
        </div>

        {/* Condizione */}
        <div className="relative">
          <select
            value={filters.condition || ''}
            onChange={e => set('condition', e.target.value)}
            className="select pr-8"
          >
            <option value="">Tutte le condizioni</option>
            {CONDITIONS.map(c => (
              <option key={c.value} value={c.value}>{c.label}</option>
            ))}
          </select>
          <ChevronIcon />
        </div>
      </div>

      {/* Reset filtri */}
      {activeCount > 0 && (
        <div className="flex justify-end">
          <button
            onClick={() => { setSearch(''); onChange({}) }}
            className="text-xs text-indigo-600 hover:text-indigo-800 font-medium flex items-center gap-1"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
            Rimuovi filtri ({activeCount})
          </button>
        </div>
      )}
    </div>
  )
}

function ChevronIcon() {
  return (
    <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none"
      fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  )
}
