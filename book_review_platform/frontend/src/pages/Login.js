import React, {useState} from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';
export default function Login(){
  const [form,setForm]=useState({email:'',password:''});
  const nav = useNavigate();
  const submit=async e=>{
    e.preventDefault();
    try{ const r = await API.post('/auth/login', form); localStorage.setItem('token', r.data.token); alert('Logged in'); nav('/'); }
    catch(err){ alert(err.response?.data?.message || 'Error'); }
  };
  return (<div className="card"><h2>Login</h2><form onSubmit={submit}>
    <input placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required/>
    <input placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} required/>
    <button>Login</button></form></div>);
}
