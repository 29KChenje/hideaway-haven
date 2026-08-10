"use client";
import React, { useEffect, useState } from 'react';
import { collection, getDocs, updateDoc, doc } from 'firebase/firestore';
import { db, auth, storage } from '@/lib/firebase';

export default function AdminBookings(){
  const [bookings, setBookings] = useState<any[]>([]);
  useEffect(()=>{ fetchBookings(); }, []);
  const fetchBookings = async ()=>{
    if (!db) {
      setBookings([]);
      return;
    }

    const snap = await getDocs(collection(db, 'bookings'));
    const bs:any[] = [];
    snap.forEach(d=> bs.push({ id: d.id, ...d.data() }));
    setBookings(bs);
  };

  const updateStatus = async (id:string, status:string)=>{
    if (!db) return;

    await updateDoc(doc(db, 'bookings', id), { bookingStatus: status });
    fetchBookings();
  };

  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="text-3xl font-serif">Bookings</h1>
      <div className="mt-6">
        {bookings.map(b=> (
          <div key={b.id} className="bg-white rounded shadow p-4 mb-3">
            <div className="flex justify-between items-center">
              <div>
                <div className="font-semibold">{b.guestName} — {b.roomId}</div>
                <div className="text-sm text-gray-600">{b.checkIn} → {b.checkOut}</div>
              </div>
              <div>
                <select value={b.bookingStatus || 'requested'} onChange={e=>updateStatus(b.id, e.target.value)} className="border p-2 rounded">
                  <option value="requested">Requested</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
