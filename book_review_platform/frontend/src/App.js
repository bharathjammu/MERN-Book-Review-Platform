import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Signup from './pages/Signup';
import Login from './pages/Login';
import BookList from './pages/BookList';
import BookDetails from './pages/BookDetails';
export default function App(){
  return (
    <BrowserRouter>
      <div className="nav">
        <Link to="/">Home</Link> | <Link to="/signup">Signup</Link> | <Link to="/login">Login</Link>
      </div>
      <Routes>
        <Route path="/" element={<BookList/>} />
        <Route path="/signup" element={<Signup/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/books/:id" element={<BookDetails/>} />
      </Routes>
    </BrowserRouter>
  );
}
