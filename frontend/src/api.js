import axios from 'axios'

// In sviluppo il proxy Vite instrада /api → localhost:3001
// In produzione su Render, VITE_API_URL punta al backend URL
const BASE = import.meta.env.VITE_API_URL
  ? `${import.meta.env.VITE_API_URL}/api`
  : '/api'

const api = axios.create({
  baseURL: BASE,
  headers: { 'Content-Type': 'application/json' }
})

export const getBooks  = (params)       => api.get('/books', { params })
export const getBook   = (id)           => api.get(`/books/${id}`)
export const getStats  = ()             => api.get('/stats')
export const createBook = (data)        => api.post('/books', data)
export const markSold  = (id, pin)      => api.patch(`/books/${id}/sold`, { pin })
export const deleteBook = (id, pin)     => api.delete(`/books/${id}`, { data: { pin } })
