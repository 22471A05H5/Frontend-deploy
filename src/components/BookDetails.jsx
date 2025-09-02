import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getBook } from '../api/bookservice'

export default function BookDetails(){
  const { id } = useParams()
  const [book, setBook] = useState(null)
  const [err, setErr] = useState('')

  useEffect(()=>{
    getBook(id).then(setBook).catch(()=>setErr('Could not load'))
  }, [id])

  if(err) return <div className="error">{err}</div>
  if(!book) return <div>Loading...</div>

  return (
    <div>
      <h2>{book.title}</h2>
      <p><strong>Author:</strong> {book.author}</p>
      <p><strong>ISBN:</strong> {book.isbn}</p>
      <p><strong>Published:</strong> {book.publishedDate}</p>
      <p><strong>Copies:</strong> {book.copies}</p>
      <Link to={`/books/${book.id}/edit`}>Edit</Link>
    </div>
  )
}
