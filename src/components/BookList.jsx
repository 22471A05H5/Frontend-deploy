import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getAllBooks, deleteBook } from '../api/bookservice'

export default function BookList(){
  const [books, setBooks] = useState([])
  const [err, setErr] = useState(null)

  async function load(){
    try{
      const data = await getAllBooks()
      setBooks(data)
    }catch(e){ setErr(e.message) }
  }

  useEffect(()=>{ load() }, [])

  async function handleDelete(id){
    if(!confirm('Delete this book?')) return
    try{
      await deleteBook(id)
      setBooks(b => b.filter(x => x.id !== id))
    }catch(e){ alert('Delete failed') }
  }

  return (
    <div>
      <h2>Books</h2>
      {err && <div className="error">{err}</div>}
      <table className="table">
        <thead>
          <tr><th>Title</th><th>Author</th><th>Copies</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {books.map(b => (
            <tr key={b.id}>
              <td><Link to={`/books/${b.id}`}>{b.title}</Link></td>
              <td>{b.author}</td>
              <td>{b.copies}</td>
              <td>
                <Link to={`/books/${b.id}/edit`}>Edit</Link>
                {' | '}
                <button className="link-like" onClick={()=>handleDelete(b.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
