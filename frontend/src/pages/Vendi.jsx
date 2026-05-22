import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { createBook } from '../api.js'
import { CURRICULA, CLASS_YEARS, CONDITIONS, SUBJECTS } from '../data/constants.js'

const EMPTY = {
  title: '', author: '', isbn: '', class_year: '', curriculum: '',
  subject: '', condition: '', price: '', contact_name: '',
  contact_email: '', contact_phone: '', description: '', pin: '', pinConfirm: ''
}

export default function Vendi() {
  const navigate  = useNavigate()
  const [form,    setForm]    = useState(EMPTY)
  const [errors,  setErrors]  = useState({})
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(null)

  const set = (k, v) => {
    setForm(f => ({ ...f, [k]: v, ...(k === 'curriculum' ? { subject: '' } : {}) }))
    setErrors(e => ({ ...e, [k]: '' }))
  }

  const validate = () => {
    const e = {}
    if (!form.title.trim())       e.title       = 'Il titolo è obbligatorio'
    if (!form.author.trim())      e.author      = 'L\'autore è obbligatorio'
    if (!form.class_year)         e.class_year  = 'Seleziona l\'anno'
    if (!form.curriculum)         e.curriculum  = 'Seleziona l\'indirizzo'
    if (!form.subject)            e.subject     = 'Seleziona la materia'
    if (!form.condition)          e.condition   = 'Seleziona la condizione'
    if (!form.price || isNaN(form.price) || Number(form.price) <= 0) e.price = 'Inserisci un prezzo valido'
    if (!form.contact_name.trim()) e.contact_name = 'Il nome è obbligatorio'
    if (!form.contact_email && !form.contact_phone) e.contact_email = 'Inserisci almeno email o telefono'
    if (!form.pin || form.pin.length < 4) e.pin = 'Il PIN deve avere almeno 4 cifre'
    if (form.pin !== form.pinConfirm)     e.pinConfirm = 'I PIN non coincidono'
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }

    setLoading(true)
    try {
      const { data } = await createBook({
        title:         form.title.trim(),
        author:        form.author.trim(),
        isbn:          form.isbn.trim(),
        class_year:    Number(form.class_year),
        curriculum:    form.curriculum,
        subject:       form.subject,
        condition:     form.condition,
        price:         Number(form.price),
        contact_name:  form.contact_name.trim(),
        contact_email: form.contact_email.trim(),
        contact_phone: form.contact_phone.trim(),
        description:   form.description.trim(),
        pin:           form.pin
      })
      setSuccess(data)
      setForm(EMPTY)
    } catch (err) {
      setErrors({ _global: err.response?.data?.error || 'Errore durante la pubblicazione. Riprova.' })
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-6">
        <div className="w-20 h-20 bg-emerald-100 rounded-3xl flex items-center justify-center text-4xl mx-auto">✅</div>
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800">Annuncio pubblicato!</h1>
          <p className="text-slate-500 mt-2">
            Il tuo libro <strong>{success.title}</strong> è ora visibile a tutti gli studenti.
          </p>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 text-left space-y-2">
          <div className="flex items-center gap-2 text-amber-700 font-bold text-sm">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            Salva il tuo PIN!
          </div>
          <p className="text-amber-600 text-sm">
            Hai impostato un PIN per gestire questo annuncio.
            <strong> Annotalo e conservalo</strong>: ti servirà per segnare il libro come venduto o per eliminare l'annuncio.
          </p>
          <p className="text-xs text-amber-500">Il PIN non viene mai mostrato di nuovo per ragioni di sicurezza.</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to={`/libro/${success.id}`} className="btn-primary justify-center">Vedi il tuo annuncio →</Link>
          <Link to="/" className="btn-secondary justify-center">Torna alla home</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 space-y-6">

      {/* Intestazione */}
      <div>
        <Link to="/" className="text-sm text-indigo-600 hover:underline flex items-center gap-1 mb-4">
          ← Torna agli annunci
        </Link>
        <h1 className="text-3xl font-extrabold text-slate-800">Vendi un libro</h1>
        <p className="text-slate-500 mt-1">Compila il form e il tuo libro sarà subito visibile a tutti gli studenti.</p>
      </div>

      {errors._global && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm">{errors._global}</div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-6">

        {/* Sezione 1 — Info libro */}
        <fieldset className="card p-6 space-y-4">
          <legend className="section-title flex items-center gap-2 mb-2">
            <span className="w-7 h-7 bg-indigo-100 text-indigo-700 rounded-lg flex items-center justify-center text-sm font-bold">1</span>
            Informazioni sul libro
          </legend>

          <div className="form-group">
            <label className="label">Titolo <span className="text-red-500">*</span></label>
            <input className="input" value={form.title} onChange={e => set('title', e.target.value)} placeholder="Es. Psicologia dell'educazione" />
            {errors.title && <Err msg={errors.title} />}
          </div>

          <div className="form-group">
            <label className="label">Autore <span className="text-red-500">*</span></label>
            <input className="input" value={form.author} onChange={e => set('author', e.target.value)} placeholder="Es. Camaioni, Aureli" />
            {errors.author && <Err msg={errors.author} />}
          </div>

          <div className="form-group">
            <label className="label">ISBN <span className="text-slate-400 font-normal text-xs">(opzionale)</span></label>
            <input className="input" value={form.isbn} onChange={e => set('isbn', e.target.value)} placeholder="978-88-..." />
          </div>
        </fieldset>

        {/* Sezione 2 — Indirizzo e anno */}
        <fieldset className="card p-6 space-y-4">
          <legend className="section-title flex items-center gap-2 mb-2">
            <span className="w-7 h-7 bg-indigo-100 text-indigo-700 rounded-lg flex items-center justify-center text-sm font-bold">2</span>
            Indirizzo e anno scolastico
          </legend>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="form-group">
              <label className="label">Indirizzo <span className="text-red-500">*</span></label>
              <div className="relative">
                <select className="select pr-8" value={form.curriculum} onChange={e => set('curriculum', e.target.value)}>
                  <option value="">Seleziona indirizzo…</option>
                  {CURRICULA.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
                </select>
                <ChevronIcon />
              </div>
              {errors.curriculum && <Err msg={errors.curriculum} />}
            </div>

            <div className="form-group">
              <label className="label">Anno <span className="text-red-500">*</span></label>
              <div className="relative">
                <select className="select pr-8" value={form.class_year} onChange={e => set('class_year', e.target.value)}>
                  <option value="">Seleziona anno…</option>
                  {CLASS_YEARS.map(y => <option key={y.value} value={y.value}>{y.label}</option>)}
                </select>
                <ChevronIcon />
              </div>
              {errors.class_year && <Err msg={errors.class_year} />}
            </div>
          </div>

          <div className="form-group">
            <label className="label">Materia <span className="text-red-500">*</span></label>
            <div className="relative">
              <select
                className="select pr-8"
                value={form.subject}
                disabled={!form.curriculum}
                onChange={e => set('subject', e.target.value)}
              >
                <option value="">{form.curriculum ? 'Seleziona materia…' : 'Prima seleziona l\'indirizzo'}</option>
                {form.curriculum && SUBJECTS[form.curriculum].map(s => <option key={s} value={s}>{s}</option>)}
              </select>
              <ChevronIcon />
            </div>
            {errors.subject && <Err msg={errors.subject} />}
          </div>
        </fieldset>

        {/* Sezione 3 — Condizione e prezzo */}
        <fieldset className="card p-6 space-y-4">
          <legend className="section-title flex items-center gap-2 mb-2">
            <span className="w-7 h-7 bg-indigo-100 text-indigo-700 rounded-lg flex items-center justify-center text-sm font-bold">3</span>
            Condizione e prezzo
          </legend>

          <div className="form-group">
            <label className="label">Condizione <span className="text-red-500">*</span></label>
            <div className="grid grid-cols-3 gap-3">
              {CONDITIONS.map(c => (
                <label key={c.value}
                  className={`relative flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 cursor-pointer transition-all text-center
                    ${form.condition === c.value
                      ? 'border-indigo-500 bg-indigo-50'
                      : 'border-slate-200 hover:border-slate-300 bg-white'}`}
                >
                  <input type="radio" name="condition" value={c.value}
                    checked={form.condition === c.value}
                    onChange={() => set('condition', c.value)}
                    className="sr-only"
                  />
                  <span className={`w-2.5 h-2.5 rounded-full ${c.dotClass}`} />
                  <span className="font-semibold text-sm text-slate-700">{c.label}</span>
                  <span className="text-xs text-slate-400 leading-snug hidden sm:block">{c.description}</span>
                </label>
              ))}
            </div>
            {errors.condition && <Err msg={errors.condition} />}
          </div>

          <div className="form-group">
            <label className="label">Prezzo (€) <span className="text-red-500">*</span></label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-medium">€</span>
              <input
                type="number" min="0.5" step="0.5"
                className="input pl-8"
                value={form.price}
                onChange={e => set('price', e.target.value)}
                placeholder="0.00"
              />
            </div>
            {errors.price && <Err msg={errors.price} />}
          </div>

          <div className="form-group">
            <label className="label">Note aggiuntive <span className="text-slate-400 font-normal text-xs">(opzionale)</span></label>
            <textarea
              rows={3}
              className="input resize-none"
              value={form.description}
              onChange={e => set('description', e.target.value)}
              placeholder="Es. Sottolineature a matita, copertina rigida, include schede di appunti…"
            />
          </div>
        </fieldset>

        {/* Sezione 4 — Contatti */}
        <fieldset className="card p-6 space-y-4">
          <legend className="section-title flex items-center gap-2 mb-2">
            <span className="w-7 h-7 bg-indigo-100 text-indigo-700 rounded-lg flex items-center justify-center text-sm font-bold">4</span>
            Informazioni di contatto
          </legend>

          <div className="form-group">
            <label className="label">Nome <span className="text-red-500">*</span></label>
            <input className="input" value={form.contact_name} onChange={e => set('contact_name', e.target.value)} placeholder="Il tuo nome" />
            {errors.contact_name && <Err msg={errors.contact_name} />}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="form-group">
              <label className="label">Email</label>
              <input type="email" className="input" value={form.contact_email} onChange={e => set('contact_email', e.target.value)} placeholder="nome@esempio.it" />
              {errors.contact_email && <Err msg={errors.contact_email} />}
            </div>
            <div className="form-group">
              <label className="label">Telefono / WhatsApp</label>
              <input type="tel" className="input" value={form.contact_phone} onChange={e => set('contact_phone', e.target.value)} placeholder="3xx xxx xxxx" />
            </div>
          </div>
          <p className="text-xs text-slate-400">Inserisci almeno uno tra email e telefono. Il contatto sarà visibile a chiunque visualizzi l'annuncio.</p>
        </fieldset>

        {/* Sezione 5 — PIN */}
        <fieldset className="card p-6 space-y-4 ring-amber-200 ring-1">
          <legend className="section-title flex items-center gap-2 mb-2">
            <span className="w-7 h-7 bg-amber-100 text-amber-700 rounded-lg flex items-center justify-center text-sm font-bold">5</span>
            PIN di gestione
          </legend>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-700">
            <strong>Importante:</strong> il PIN ti servirà per segnare il libro come venduto o eliminare l'annuncio. Scegli un codice facile da ricordare e <strong>annotalo</strong>. Non potrà essere recuperato.
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="form-group">
              <label className="label">Scegli PIN <span className="text-red-500">*</span></label>
              <input
                type="password"
                className="input tracking-widest"
                value={form.pin}
                onChange={e => set('pin', e.target.value)}
                placeholder="4–8 caratteri"
                maxLength={8}
              />
              {errors.pin && <Err msg={errors.pin} />}
            </div>
            <div className="form-group">
              <label className="label">Conferma PIN <span className="text-red-500">*</span></label>
              <input
                type="password"
                className="input tracking-widest"
                value={form.pinConfirm}
                onChange={e => set('pinConfirm', e.target.value)}
                placeholder="Ripeti il PIN"
                maxLength={8}
              />
              {errors.pinConfirm && <Err msg={errors.pinConfirm} />}
            </div>
          </div>
        </fieldset>

        {/* Submit */}
        <button type="submit" disabled={loading} className="btn-primary w-full justify-center text-base py-3">
          {loading
            ? <><Spinner /> Pubblicazione in corso…</>
            : <>Pubblica annuncio</>
          }
        </button>
      </form>
    </div>
  )
}

const Err = ({ msg }) => <p className="text-xs text-red-500 mt-1">{msg}</p>

function Spinner() {
  return (
    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
    </svg>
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
