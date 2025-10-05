import React, {useEffect, useState} from 'react';
import API from '../api';
import { Link } from 'react-router-dom';
export default function BookList(){
  const [books,setBooks]=useState([]);
  const [page,setPage]=useState(1);
  const [pages,setPages]=useState(1);
  useEffect(()=>{ fetchBooks(); },[page]);
  async function fetchBooks(){
    try{ const r = await API.get(`/books?page=${page}`); setBooks(r.data.books); setPages(r.data.pages); }
    catch(err){ console.error(err); alert('Could not load books'); }
  }
  return (<div className="container">
    <h1>Books</h1>
    {books.map(b=> <div key={b._id} className="book"><h3>{b.title}</h3><p>by {b.author} - added by {b.addedBy?.name}</p><Link to={'/books/'+b._id}>Details</Link></div>)}
    <div className="pagination">
      <button onClick={()=>setPage(p=>Math.max(1,p-1))}>Prev</button>
      <span>Page {page} / {pages}</span>
      <button onClick={()=>setPage(p=>Math.min(p+1,pages))}>Next</button>
    </div>
  </div>);
}
