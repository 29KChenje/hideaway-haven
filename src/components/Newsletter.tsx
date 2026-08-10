"use client";
import React, { useState } from 'react';

export default function Newsletter(){
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<string | null>(null);

  const subscribe = async (e:any) => {
    e.preventDefault();
    setStatus('loading');
    try{
      const res = await fetch('/api/subscribe', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ email }) });
      const j = await res.json();
      if(j.success) setStatus('success'); else setStatus('error');
    }catch(err){
      setStatus('error');
    }
  };

  return (
    <form onSubmit={subscribe} className="mt-6 flex gap-2 max-w-md">
      <input type="email" required placeholder="Your email" value={email} onChange={e=>setEmail(e.target.value)} className="flex-1 p-2 border rounded" />
      <button className="px-4 py-2 bg-hideaway text-white rounded">Subscribe</button>
      {status === 'success' && <div className="text-green-600">Subscribed!</div>}
    </form>
  );
}
