import React, {useEffect, useState} from 'react';
import API from '../api';
import { useParams } from 'react-router-dom';
export default function BookDetails(){
  const {id} = useParams();
  const [data,setData]=useState(null);
  const [form,setForm]=useState({rating:5, reviewText:''});
  useEffect(()=>{ fetch(); },[id]);
  async function fetch(){ try{ const r = await API.get('/books/'+id); setData(r.data); }catch(err){ console.error(err); } }
  async function addReview(e){ e.preventDefault(); try{ await API.post('/reviews', {...form, bookId:id}); alert('Review added'); setForm({rating:5,reviewText:''}); fetch(); }catch(err){ alert(err.response?.data?.message||'Error'); } }
  return (<div className="container">{data ? (<>
    <h2>{data.book.title}</h2><p>by {data.book.author}</p>
    <p>{data.book.description}</p>
    <p>Average Rating: {data.averageRating ?? 'No reviews'}</p>
    <hr/>
    <h3>Reviews</h3>
    {data.reviews.map(r=>(<div key={r._id} className="review"><b>{r.userId?.name}</b> - {r.rating} stars<p>{r.reviewText}</p></div>))}
    <hr/>
    <h3>Add review</h3>
    <form onSubmit={addReview}><label>Rating</label><select value={form.rating} onChange={e=>setForm({...form,rating:parseInt(e.target.value)})}>
      {[5,4,3,2,1].map(n=><option key={n} value={n}>{n}</option>)}</select>
      <textarea placeholder="Review" value={form.reviewText} onChange={e=>setForm({...form,reviewText:e.target.value})}></textarea>
      <button>Add Review</button>
    </form>
  </>) : <p>Loading...</p>}</div>);
}
