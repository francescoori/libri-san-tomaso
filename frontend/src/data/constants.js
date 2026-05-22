export const CURRICULA = [
  {
    value: 'scienze_umane',
    label: 'Scienze Umane',
    short: 'LSU',
    color: 'blue',
    badgeClass: 'bg-blue-100 text-blue-800 ring-blue-200'
  },
  {
    value: 'economico_sociale',
    label: 'Economico Sociale',
    short: 'LES',
    color: 'violet',
    badgeClass: 'bg-violet-100 text-violet-800 ring-violet-200'
  }
]

export const CLASS_YEARS = [
  { value: 1, label: '1ª Anno' },
  { value: 2, label: '2ª Anno' },
  { value: 3, label: '3ª Anno' },
  { value: 4, label: '4ª Anno' },
  { value: 5, label: '5ª Anno' }
]

export const CONDITIONS = [
  {
    value: 'ottimo',
    label: 'Ottimo',
    description: 'Come nuovo, nessun segno di usura',
    badgeClass: 'bg-emerald-100 text-emerald-800 ring-emerald-200',
    dotClass: 'bg-emerald-500'
  },
  {
    value: 'buono',
    label: 'Buono',
    description: "Qualche segno d'uso ma in buone condizioni",
    badgeClass: 'bg-amber-100 text-amber-800 ring-amber-200',
    dotClass: 'bg-amber-500'
  },
  {
    value: 'accettabile',
    label: 'Accettabile',
    description: 'Segni evidenti di utilizzo, completo e leggibile',
    badgeClass: 'bg-orange-100 text-orange-800 ring-orange-200',
    dotClass: 'bg-orange-500'
  }
]

export const SUBJECTS = {
  scienze_umane: [
    'Italiano',
    'Latino',
    'Storia e Geografia',
    'Inglese',
    'Filosofia',
    'Storia',
    'Scienze Umane',
    'Diritto ed Economia',
    'Matematica',
    'Fisica',
    'Scienze Naturali',
    "Storia dell'Arte",
    'Scienze Motorie',
    'Religione',
    'Altro'
  ],
  economico_sociale: [
    'Italiano',
    'Storia e Geografia',
    'Inglese',
    'Seconda Lingua Straniera',
    'Filosofia',
    'Storia',
    'Scienze Umane',
    'Diritto ed Economia',
    'Matematica',
    'Fisica',
    'Scienze Naturali',
    "Storia dell'Arte",
    'Scienze Motorie',
    'Religione',
    'Altro'
  ]
}

export const ALL_SUBJECTS = [
  ...new Set([...SUBJECTS.scienze_umane, ...SUBJECTS.economico_sociale])
].sort()

export function getCurriculum(value) {
  return CURRICULA.find(c => c.value === value)
}

export function getCondition(value) {
  return CONDITIONS.find(c => c.value === value)
}

export function formatPrice(price) {
  return new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' }).format(price)
}

export function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('it-IT', {
    day: '2-digit', month: 'long', year: 'numeric'
  })
}
