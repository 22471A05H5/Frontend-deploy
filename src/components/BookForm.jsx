import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { createBook, getBook, updateBook } from '../api/bookservice'

export default function BookForm({ edit }){
  const [book, setBook] = useState({ title:'', author:'', isbn:'', publishedDate:'', copies:1 })
  const [err, setErr] = useState('')
  const navigate = useNavigate()
  const { id } = useParams()

  useEffect(()=>{
    if(edit && id){
      getBook(id).then(b => {
        // convert date to yyyy-mm-dd if present
        setBook({ ...b, publishedDate: b.publishedDate ? b.publishedDate.split('T')[0] : '' })
      }).catch(()=>setErr('Could not load book'))
    }
  }, [edit, id])

  async function handleSubmit(e){
    e.preventDefault()
    try{
      if(edit){
        await updateBook(id, book)
      } else {
        await createBook(book)
      }
      navigate('/')
    }catch(e){ setErr(e.message) }
  }

  function change(e){
    const { name, value } = e.target
    setBook(b => ({ ...b, [name]: name === 'copies' ? Number(value) : value }))
  }

  return (
    <div>
      <h2>{edit ? 'Edit Book' : 'Add Book'}</h2>
      {err && <div className="error">{err}</div>}
      <form onSubmit={handleSubmit} className="form">
        <label>Title<input name="title" value={book.title} onChange={change} required/></label>
        <label>Author<input name="author" value={book.author} onChange={change} required/></label>
        <label>ISBN<input name="isbn" value={book.isbn} onChange={change}/></label>
        <label>Published Date<input type="date" name="publishedDate" value={book.publishedDate} onChange={change}/></label>
        <label>Copies<input type="number" name="copies" value={book.copies} onChange={change} min={0}/></label>
        <div>
          <button type="submit">Save</button>
        </div>
      </form>
    </div>
  )
}
