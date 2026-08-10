"use client";
import React, { useState } from 'react';

export default function Contact(){
  const [form, setForm] = useState({ name:'', email:'', message:'' });
  const submit = async (e:any)=>{
    e.preventDefault();
    alert('Thanks — we will get back to you shortly.');
    setForm({ name:'', email:'', message:''});
  };

  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="text-3xl font-serif">Contact</h1>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="font-semibold">Contact details</h3>
          <p className="mt-2 text-gray-700">Phone: +27 21 XXX XXXX</p>
          <p>Email: stay@hideawayhaven.co.za</p>
          <p className="mt-2">Address: Cape Town, South Africa</p>
        </div>
        <div>
          <form onSubmit={submit}>
            <input required placeholder="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} className="block w-full border p-2 rounded mt-2" />
            <input required placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} className="block w-full border p-2 rounded mt-2" />
            <textarea required placeholder="Message" value={form.message} onChange={e=>setForm({...form, message:e.target.value})} className="block w-full border p-2 rounded mt-2" />
            <button className="mt-3 px-4 py-2 bg-haven text-white rounded">Send</button>
          </form>
        </div>
      </div>
      <div className="mt-8">
        <h4 className="font-semibold">Find us</h4>
        <div className="mt-2 w-full h-64 bg-gray-200">Map placeholder (Google Maps will load on deploy)</div>
      </div>
    </div>
  );
}
