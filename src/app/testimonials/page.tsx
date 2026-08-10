"use client";
import React, { useEffect, useState } from 'react';
import { collection, getDocs, addDoc } from 'firebase/firestore';
import { db } from '../../lib/firebase';

export default function Testimonials(){
  const [reviews, setReviews] = useState<any[]>([]);
  const [form, setForm] = useState({ guestName: '', rating: 5, review: '' });

  useEffect(()=>{
    (async ()=>{
      if (!db) {
        setReviews([]);
        return;
      }

      const snap = await getDocs(collection(db, 'reviews'));
      const rs:any[] = [];
      snap.forEach(d=> rs.push({ id: d.id, ...d.data() }));
      setReviews(rs.filter(r=> r.approved));
    })();
  },[]);

  const submit = async (e:any)=>{
    e.preventDefault();
    if (!db) {
      alert('Firebase is not configured yet.');
      return;
    }

    try{
      await addDoc(collection(db, 'reviews'), { ...form, approved: false, date: new Date().toISOString() });
      setForm({ guestName: '', rating: 5, review: '' });
      alert('Thanks — your review will be visible after approval.');
    }catch(err:any){
      alert('Error submitting review: '+ (err.message || err));
    }
  };

  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="text-3xl font-serif">Testimonials</h1>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          {reviews.map(r=> (
            <div key={r.id} className="bg-white rounded shadow p-4 mb-4">
              <div className="font-semibold">{r.guestName} — {r.rating}★</div>
              <p className="text-sm text-gray-700 mt-2">{r.review}</p>
            </div>
          ))}
        </div>
        <div>
          <h3 className="font-semibold">Leave a review</h3>
          <form onSubmit={submit} className="mt-4">
            <input required placeholder="Name" value={form.guestName} onChange={e=>setForm({...form, guestName: e.target.value})} className="block w-full border p-2 rounded mt-2" />
            <select value={form.rating} onChange={e=>setForm({...form, rating: Number(e.target.value)})} className="block w-full border p-2 rounded mt-2">
              {[5,4,3,2,1].map(n=> <option key={n} value={n}>{n} stars</option>)}
            </select>
            <textarea required value={form.review} onChange={e=>setForm({...form, review: e.target.value})} className="block w-full border p-2 rounded mt-2" />
            <button className="mt-3 px-4 py-2 bg-haven text-white rounded">Submit review</button>
          </form>
        </div>
      </div>
    </div>
  );
}
