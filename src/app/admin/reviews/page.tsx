"use client";
import React, { useEffect, useState } from 'react';
import { collection, getDocs, updateDoc, doc } from 'firebase/firestore';
import { storage, db } from "@/lib/firebase";

export default function AdminReviews(){
  const [reviews, setReviews] = useState<any[]>([]);
  useEffect(()=>{ fetch(); }, []);
  const fetch = async ()=>{
    if (!db) {
      setReviews([]);
      return;
    }

    const snap = await getDocs(collection(db, 'reviews'));
    const rs:any[] = [];
    snap.forEach(d=> rs.push({ id: d.id, ...d.data() }));
    setReviews(rs);
  };
  const approve = async (id:string)=>{
    if (!db) return;

    await updateDoc(doc(db, 'reviews', id), { approved: true });
    fetch();
  };
  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="text-3xl font-serif">Manage Reviews</h1>
      <div className="mt-6">
        {reviews.map(r=> (
          <div key={r.id} className="bg-white rounded shadow p-4 mb-3">
            <div className="font-semibold">{r.guestName} — {r.rating}★</div>
            <p className="text-sm text-gray-700">{r.review}</p>
            {!r.approved && <button onClick={()=>approve(r.id)} className="mt-2 px-3 py-1 bg-haven text-white rounded">Approve</button>}
          </div>
        ))}
      </div>
    </div>
  );
}
