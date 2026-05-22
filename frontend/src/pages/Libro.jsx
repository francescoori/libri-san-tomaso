import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { getBook, markSold, deleteBook } from '../api.js'
import { getCurriculum, getCondition, formatPrice, formatDate } from '../data/constants.js'

export default function Libro() {
  const { id }    = useParams()
  const navigate  = useNavigate()
  const [book,    setBook]    = useState(null)
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)

  useEffect(() => {
    getBook(id)
      .then(r => setBook(r.data))
      .catch(() => setError('Annuncio non trovato o rimosso.'))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <Loading />
  if (error)   return <NotFound msg={error} />

  return <BookDetail book={book} onUpdate={setBook} onDelete={() => navigate('/')} />
}

// ── Dettaglio ────────────────────────────────────────────────────────────────
function BookDetail({ book, onUpdate, onDelete }) {
  const curriculum = getCurriculum(book.curriculum)
  const condition  = getCondition(book.condition)
  const [manageOpen, setManageOpen] = useState(false)
  const [pin,        setPin]        = useState('')
  const [pinError,   setPinError]   = useState('')
  const [working,    setWorking]    = useState(false)

  const doAction = async (action) => {
    if (!pin.trim()) { setPinError('Inserisci il PIN'); return }
    setWorking(true); setPinError('')
    try {
      if (action === 'sold') {
        await markSold(book.id, pin)
        onUpdate({ ...book, sold: 1 })
      } else {
        await deleteBook(book.id, pin)
        onDelete()
      }
    } catch (err) {
      setPinError(err.response?.data?.error || 'Errore. Riprova.')
    } finally {
      setWorking(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-6">

      {/* Breadcrumb */}
      <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-indigo-600 hover:underline">
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        Torna agli annunci
      </Link>

      {/* Card principale */}
      <article className="card overflow-visible">
        {/* Barra colore */}
        <div className={`h-2 w-full ${curriculum?.color === 'blue' ? 'bg-blue-500' : 'bg-violet-500'}`} />

        <div className="p-6 sm:p-8 space-y-6">

          {/* Badge e stato */}
          <div className="flex flex-wrap items-start gap-2 justify-between">
            <div className="flex flex-wrap gap-2">
              <span className={`badge ${curriculum?.badgeClass}`}>{curriculum?.label}</span>
              <span className={`badge ${condition?.badgeClass}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${condition?.dotClass}`} />
                {condition?.label}
              </span>
              <span className="badge bg-slate-100 text-slate-600 ring-slate-200">{book.class_year}ª anno</span>
            </div>
            {book.sold === 1 && (
              <span className="badge bg-red-100 text-red-700 ring-red-200 text-sm px-3 py-1">
                Già venduto
              </span>
            )}
          </div>

          {/* Titolo e autore */}
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 leading-tight">{book.title}</h1>
            <p className="text-lg text-slate-500 mt-1">{book.author}</p>
            {book.isbn && <p className="text-xs text-slate-400 mt-1">ISBN: {book.isbn}</p>}
          </div>

          {/* Info griglia */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <InfoBox icon="📚" label="Materia"    value={book.subject} />
            <InfoBox icon="🗓"  label="Pubblicato" value={formatDate(book.created_at)} />
            <InfoBox icon="💰"  label="Prezzo"     value={formatPrice(book.price)} accent />
          </div>

          {/* Descrizione */}
          {book.description && (
            <div>
              <h2 className="font-semibold text-slate-700 mb-2 text-sm">Note del venditore</h2>
              <p className="text-slate-600 text-sm leading-relaxed bg-slate-50 rounded-xl p-4">{book.description}</p>
            </div>
          )}
        </div>
      </article>

      {/* Contatti */}
      {book.sold !== 1 && (
        <div className="card p-6 sm:p-8 space-y-4 ring-emerald-200 ring-1">
          <h2 className="font-bold text-slate-800 flex items-center gap-2">
            <svg className="w-5 h-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            Contatta il venditore
          </h2>

          <p className="text-sm text-slate-600">
            Sei interessato? Contatta direttamente <strong>{book.contact_name}</strong> per accordarvi sull'incontro a scuola.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            {book.contact_email && (
              <a
                href={`mailto:${book.contact_email}?subject=Interesse per: ${book.title}`}
                className="btn-primary flex-1 justify-center"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Scrivi email
              </a>
            )}
            {book.contact_phone && (
              <a
                href={`tel:${book.contact_phone}`}
                className="btn-secondary flex-1 justify-center"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                {book.contact_phone}
              </a>
            )}
          </div>
        </div>
      )}

      {/* Gestione annuncio (venditore) */}
      <div className="card overflow-hidden">
        <button
          onClick={() => setManageOpen(o => !o)}
          className="w-full flex items-center justify-between p-5 text-left hover:bg-slate-50 transition-colors"
        >
          <span className="font-semibold text-slate-600 text-sm flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Sei il venditore? Gestisci il tuo annuncio
          </span>
          <svg className={`w-4 h-4 text-slate-400 transition-transform ${manageOpen ? 'rotate-180' : ''}`}
            fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {manageOpen && (
          <div className="border-t border-slate-100 p-5 space-y-4">
            <p className="text-sm text-slate-500">Inserisci il PIN scelto al momento della pubblicazione per gestire l'annuncio.</p>

            <div className="flex gap-3">
              <input
                type="password"
                className="input flex-1 tracking-widest"
                placeholder="Il tuo PIN"
                value={pin}
                onChange={e => { setPin(e.target.value); setPinError('') }}
                maxLength={8}
              />
            </div>
            {pinError && <p className="text-xs text-red-500">{pinError}</p>}

            <div className="flex flex-col sm:flex-row gap-3">
              {book.sold !== 1 && (
                <button
                  onClick={() => doAction('sold')}
                  disabled={working}
                  className="btn-secondary flex-1 justify-center text-emerald-700 ring-emerald-200 hover:bg-emerald-50"
                >
                  {working ? <Spinner /> : (
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                  Segna come venduto
                </button>
              )}
              <button
                onClick={() => doAction('delete')}
                disabled={working}
                className="btn-danger flex-1 justify-center"
              >
                {working ? <Spinner /> : (
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                )}
                Elimina annuncio
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// ── Utilities ────────────────────────────────────────────────────────────────
function InfoBox({ icon, label, value, accent }) {
  return (
    <div className="bg-slate-50 rounded-xl p-4">
      <div className="text-lg mb-1">{icon}</div>
      <div className="text-xs text-slate-500 font-medium mb-0.5">{label}</div>
      <div className={`font-bold ${accent ? 'text-indigo-600 text-xl' : 'text-slate-800 text-sm'}`}>{value}</div>
    </div>
  )
}

function Spinner() {
  return (
    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
    </svg>
  )
}

function Loading() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16 space-y-4">
      <div className="h-6 w-32 bg-slate-200 rounded animate-pulse" />
      <div className="card p-8 space-y-4">
        <div className="h-8 w-3/4 bg-slate-200 rounded animate-pulse" />
        <div className="h-4 w-1/2 bg-slate-100 rounded animate-pulse" />
        <div className="grid grid-cols-3 gap-4 pt-4">
          {[...Array(3)].map((_, i) => <div key={i} className="h-20 bg-slate-100 rounded-xl animate-pulse" />)}
        </div>
      </div>
    </div>
  )
}

function NotFound({ msg }) {
  return (
    <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
      <div className="text-5xl">📭</div>
      <h2 className="text-xl font-bold text-slate-700">{msg}</h2>
      <Link to="/" className="btn-primary inline-flex">← Torna agli annunci</Link>
    </div>
  )
}
