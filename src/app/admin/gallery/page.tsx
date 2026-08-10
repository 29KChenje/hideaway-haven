"use client";
import React, { useState } from 'react';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { collection, addDoc } from 'firebase/firestore';
import { storage, db } from "@/lib/firebase";
export default function AdminGallery(){
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState('');

  const upload = async (e:any)=>{
    e.preventDefault();
    if(!file) return;
    if (!storage || !db) {
      setStatus('Firebase is not configured.');
      return;
    }

    setStatus('Uploading...');
    const storageRef = ref(storage, `gallery/${Date.now()}_${file.name}`);
    await uploadBytes(storageRef, file);
    const url = await getDownloadURL(storageRef);
    await addDoc(collection(db, 'gallery'), { url, createdAt: new Date().toISOString() });
    setStatus('Uploaded');
    setFile(null);
  };

  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="text-3xl font-serif">Manage Gallery</h1>
      <form onSubmit={upload} className="mt-6 bg-white rounded shadow p-4">
        <input type="file" accept="image/*" onChange={e=> setFile(e.target.files ? e.target.files[0] : null)} />
        <button className="mt-3 px-4 py-2 bg-haven text-white rounded">Upload</button>
        <div className="mt-2">{status}</div>
      </form>
    </div>
  );
}
