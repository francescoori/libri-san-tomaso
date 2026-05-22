import { useNavigate } from 'react-router-dom'
import { getCurriculum, getCondition, formatPrice, formatDate } from '../data/constants.js'

export default function BookCard({ book }) {
  const navigate  = useNavigate()
  const curriculum = getCurriculum(book.curriculum)
  const condition  = getCondition(book.condition)

  return (
    <article
      onClick={() => navigate(`/libro/${book.id}`)}
      className="card cursor-pointer group hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col"
    >
      {/* Barra colorata in cima */}
      <div className={`h-1.5 w-full ${curriculum?.color === 'blue' ? 'bg-blue-500' : 'bg-violet-500'}`} />

      <div className="p-5 flex flex-col flex-1 gap-3">

        {/* Header: curriculum + condizione */}
        <div className="flex items-start justify-between gap-2">
          <span className={`badge ${curriculum?.badgeClass}`}>
            {curriculum?.short} · {book.class_year}ª
          </span>
          <span className={`badge ${condition?.badgeClass}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${condition?.dotClass}`} />
            {condition?.label}
          </span>
        </div>

        {/* Titolo e autore */}
        <div className="flex-1">
          <h3 className="font-bold text-slate-800 text-base leading-snug group-hover:text-indigo-600 transition-colors line-clamp-2">
            {book.title}
          </h3>
          <p className="text-sm text-slate-500 mt-0.5">{book.author}</p>
        </div>

        {/* Materia */}
        <div className="flex items-center gap-1.5 text-xs text-slate-500">
          <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          {book.subject}
        </div>

        {/* Footer: prezzo + data */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-100">
          <span className="text-xl font-extrabold text-indigo-600">
            {formatPrice(book.price)}
          </span>
          <span className="text-xs text-slate-400">{formatDate(book.created_at)}</span>
        </div>

        {/* CTA */}
        <div className="text-center text-xs font-semibold text-indigo-500 group-hover:text-indigo-700 transition-colors">
          Vedi dettagli →
        </div>
      </div>
    </article>
  )
}
