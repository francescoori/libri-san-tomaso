import express from 'express'
import cors from 'cors'
import bcrypt from 'bcryptjs'
import { v4 as uuidv4 } from 'uuid'
import { createClient } from '@supabase/supabase-js'

// ── Supabase ─────────────────────────────────────────────────────────────────
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY   // service role key: bypassa RLS server-side
)

// ── App ──────────────────────────────────────────────────────────────────────
const app = express()
app.use(cors())
app.use(express.json())

// ── Costanti di validazione ──────────────────────────────────────────────────
const VALID_CURRICULA  = ['scienze_umane', 'economico_sociale']
const VALID_CONDITIONS = ['ottimo', 'buono', 'accettabile']
const VALID_YEARS      = [1, 2, 3, 4, 5]

// Colonne pubbliche (senza pin_hash)
const PUBLIC_COLS = 'id,title,author,isbn,class_year,curriculum,subject,condition,price,contact_name,contact_email,contact_phone,description,sold,created_at'

function validate(body) {
  const { title, author, class_year, curriculum, subject, condition, price, contact_name, pin } = body
  if (!title?.trim())        return 'Il titolo è obbligatorio'
  if (!author?.trim())       return "L'autore è obbligatorio"
  if (!VALID_YEARS.includes(Number(class_year))) return 'Anno scolastico non valido'
  if (!VALID_CURRICULA.includes(curriculum))     return 'Indirizzo non valido'
  if (!subject?.trim())      return 'La materia è obbligatoria'
  if (!VALID_CONDITIONS.includes(condition))     return 'Condizione non valida'
  if (!price || isNaN(price) || Number(price) <= 0) return 'Prezzo non valido'
  if (!contact_name?.trim()) return 'Il nome è obbligatorio'
  if (!pin || String(pin).length < 4) return 'Il PIN deve avere almeno 4 caratteri'
  return null
}

// ── GET /api/books ───────────────────────────────────────────────────────────
app.get('/api/books', async (req, res) => {
  const { curriculum, class_year, subject, condition, q, sold } = req.query

  let query = supabase.from('listings').select(PUBLIC_COLS)

  if (sold !== 'true')  query = query.eq('sold', false)
  if (curriculum && VALID_CURRICULA.includes(curriculum))    query = query.eq('curriculum', curriculum)
  if (class_year && VALID_YEARS.includes(Number(class_year))) query = query.eq('class_year', Number(class_year))
  if (subject)          query = query.eq('subject', subject)
  if (condition && VALID_CONDITIONS.includes(condition))     query = query.eq('condition', condition)
  if (q?.trim())        query = query.or(`title.ilike.%${q.trim()}%,author.ilike.%${q.trim()}%,subject.ilike.%${q.trim()}%`)

  query = query.order('created_at', { ascending: false })

  const { data, error } = await query
  if (error) return res.status(500).json({ error: error.message })
  res.json(data)
})

// ── GET /api/books/:id ───────────────────────────────────────────────────────
app.get('/api/books/:id', async (req, res) => {
  const { data, error } = await supabase
    .from('listings')
    .select(PUBLIC_COLS)
    .eq('id', req.params.id)
    .single()

  if (error || !data) return res.status(404).json({ error: 'Annuncio non trovato' })
  res.json(data)
})

// ── POST /api/books ──────────────────────────────────────────────────────────
app.post('/api/books', async (req, res) => {
  const err = validate(req.body)
  if (err) return res.status(400).json({ error: err })

  const {
    title, author, isbn = '', class_year, curriculum, subject,
    condition, price, contact_name, contact_email = '',
    contact_phone = '', description = '', pin
  } = req.body

  const newListing = {
    id:            uuidv4(),
    title:         title.trim(),
    author:        author.trim(),
    isbn:          isbn.trim(),
    class_year:    Number(class_year),
    curriculum,
    subject:       subject.trim(),
    condition,
    price:         Number(price),
    contact_name:  contact_name.trim(),
    contact_email: contact_email.trim(),
    contact_phone: contact_phone.trim(),
    description:   description.trim(),
    pin_hash:      await bcrypt.hash(String(pin), 10),
    sold:          false
  }

  const { data, error } = await supabase
    .from('listings')
    .insert(newListing)
    .select(PUBLIC_COLS)
    .single()

  if (error) return res.status(500).json({ error: error.message })
  res.status(201).json(data)
})

// ── PATCH /api/books/:id/sold ────────────────────────────────────────────────
app.patch('/api/books/:id/sold', async (req, res) => {
  // Recupera pin_hash (richiede service key)
  const { data: listing, error } = await supabase
    .from('listings')
    .select('pin_hash')
    .eq('id', req.params.id)
    .single()

  if (error || !listing) return res.status(404).json({ error: 'Annuncio non trovato' })

  const ok = await bcrypt.compare(String(req.body.pin ?? ''), listing.pin_hash)
  if (!ok) return res.status(401).json({ error: 'PIN non corretto' })

  const { error: updateError } = await supabase
    .from('listings')
    .update({ sold: true })
    .eq('id', req.params.id)

  if (updateError) return res.status(500).json({ error: updateError.message })
  res.json({ success: true })
})

// ── DELETE /api/books/:id ────────────────────────────────────────────────────
app.delete('/api/books/:id', async (req, res) => {
  const { data: listing, error } = await supabase
    .from('listings')
    .select('pin_hash')
    .eq('id', req.params.id)
    .single()

  if (error || !listing) return res.status(404).json({ error: 'Annuncio non trovato' })

  const ok = await bcrypt.compare(String(req.body.pin ?? ''), listing.pin_hash)
  if (!ok) return res.status(401).json({ error: 'PIN non corretto' })

  const { error: deleteError } = await supabase
    .from('listings')
    .delete()
    .eq('id', req.params.id)

  if (deleteError) return res.status(500).json({ error: deleteError.message })
  res.json({ success: true })
})

// ── GET /api/stats ───────────────────────────────────────────────────────────
app.get('/api/stats', async (_req, res) => {
  const [avail, soldRes, total] = await Promise.all([
    supabase.from('listings').select('id', { count: 'exact', head: true }).eq('sold', false),
    supabase.from('listings').select('id', { count: 'exact', head: true }).eq('sold', true),
    supabase.from('listings').select('id', { count: 'exact', head: true })
  ])
  res.json({
    available: avail.count  ?? 0,
    sold:      soldRes.count ?? 0,
    total:     total.count  ?? 0
  })
})

// ── Start ────────────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`\n📚 LibriSanTomaso backend avviato`)
  console.log(`   → http://localhost:${PORT}\n`)
})
