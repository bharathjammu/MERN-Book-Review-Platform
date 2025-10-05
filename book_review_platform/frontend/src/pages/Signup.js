import React, {useState} from 'react';
import API from '../api';
export default function Signup(){
  const [form,setForm]=useState({name:'',email:'',password:''});
  const submit=async e=>{
    e.preventDefault();
    try{ await API.post('/auth/signup', form); alert('Registered. Please login.'); setForm({name:'',email:'',password:''}); }
    catch(err){ alert(err.response?.data?.message || 'Error'); }
  };
  return (<div className="card"><h2>Signup</h2><form onSubmit={submit}>
    <input placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required/>
    <input placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required/>
    <input placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} required/>
    <button>Signup</button></form></div>);
}
