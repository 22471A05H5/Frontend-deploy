const API = 'http://localhost:8085/api/books'

export async function getAllBooks() {
  const res = await fetch(API)
  return res.json()
}

export async function getBook(id) {
  const res = await fetch(`${API}/${id}`)
  if (!res.ok) throw new Error('Book not found')
  return res.json()
}

export async function createBook(book) {
  const res = await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(book),
  })
  return res.json()
}

export async function updateBook(id, book) {
  const res = await fetch(`${API}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(book),
  })
  return res.json()
}

export async function deleteBook(id) {
  const res = await fetch(`${API}/${id}`, { method: 'DELETE' })
  if (res.status !== 204) throw new Error('Delete failed')
}
