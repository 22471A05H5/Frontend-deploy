import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import { BrowserRouter, Routes, Route } from 'react-router-dom'
import BookList from './components/BookList'
import BookForm from './components/BookForm'
import BookDetails from './components/BookDetails'
import Navbar from './components/Navbar'

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<BookList />} />
          <Route path="/books/new" element={<BookForm />} />
          <Route path="/books/:id/edit" element={<BookForm edit />} />
          <Route path="/books/:id" element={<BookDetails />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
