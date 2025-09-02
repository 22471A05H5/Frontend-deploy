import { Link } from 'react-router-dom'

export default function Navbar(){
  return (
    <nav className="nav">
      <div className="nav-inner">
        <Link to="/" className="brand">Library</Link>
        <div>
          <Link to="/">Books</Link>
          <Link to="/books/new">Add Book</Link>
        </div>
      </div>
    </nav>
  )
}
