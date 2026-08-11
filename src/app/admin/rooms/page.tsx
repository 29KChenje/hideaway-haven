"use client";
import React, { useEffect, useState } from 'react';
import { collection, getDocs, addDoc, deleteDoc, doc } from 'firebase/firestore';
import { storage, db } from "@/lib/firebase";

export default function AdminRooms(){
  const [rooms, setRooms] = useState<any[]>([]);
  const [form, setForm] = useState({ name:'', price:0, capacity:2, slug:'' });

  useEffect(()=>{ fetchRooms(); }, []);
  const fetchRooms = async ()=>{
    if (!db) {
      setRooms([]);
      return;
    }

    const snap = await getDocs(collection(db, 'rooms'));
    const rs:any[] = [];
    snap.forEach(d=> rs.push({ id: d.id, ...d.data() }));
    setRooms(rs);
  };

  const add = async (e:any)=>{
    e.preventDefault();
    if (!db) return;

    await addDoc(collection(db, 'rooms'), { ...form, images: [], createdAt: new Date().toISOString() });
    setForm({ name:'', price:1000, capacity:2, slug:'' });
    fetchRooms();
  };

  const remove = async (id:string)=>{
    if(!confirm('Delete room?')) return;
    if (!db) return;

    await deleteDoc(doc(db, 'rooms', id));
    fetchRooms();
  };

  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="text-3xl font-serif">Manage Rooms</h1>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <form onSubmit={add} className="bg-white rounded shadow p-4">
            <input required placeholder="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} className="block w-full border p-2 rounded mt-2" />
            <input required type="number" placeholder="Price" value={form.price} onChange={e=>setForm({...form, price: Number(e.target.value)})} className="block w-full border p-2 rounded mt-2" />
            <input required placeholder="Slug" value={form.slug} onChange={e=>setForm({...form, slug:e.target.value})} className="block w-full border p-2 rounded mt-2" />
            <button className="mt-3 px-4 py-2 bg-haven text-white rounded">Add room</button>
          </form>
        </div>
        <div>
          {rooms.map(r=> (
            <div key={r.id} className="bg-white rounded shadow p-4 mb-3 flex justify-between items-center">
              <div>
                <div className="font-semibold">{r.name}</div>
                <div className="text-sm text-gray-600">R{r.price}</div>
              </div>
              <div>
                <button onClick={()=>remove(r.id)} className="text-red-600">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
