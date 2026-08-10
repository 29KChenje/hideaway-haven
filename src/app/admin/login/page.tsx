"use client";
import React, { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../../lib/firebase';
import { useRouter } from 'next/navigation';

export default function AdminLogin(){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = async (e:any) => {
    e.preventDefault();
    if (!auth) {
      setError('Firebase authentication is not configured yet.');
      return;
    }

    try{
      await signInWithEmailAndPassword(auth, email, password);
      router.push('/admin');
    }catch(err:any){
      setError(err.message || 'Login failed');
    }
  };

  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="text-2xl font-serif">Admin Login</h1>
      <form onSubmit={handleSubmit} className="mt-6 max-w-md">
        {error && <div className="text-red-600">{error}</div>}
        <div className="mt-3">
          <label className="text-sm">Email</label>
          <input className="block w-full border p-2 rounded mt-1" value={email} onChange={e=>setEmail(e.target.value)} />
        </div>
        <div className="mt-3">
          <label className="text-sm">Password</label>
          <input type="password" className="block w-full border p-2 rounded mt-1" value={password} onChange={e=>setPassword(e.target.value)} />
        </div>
        <button type="submit" className="mt-4 px-4 py-2 bg-haven text-white rounded">Sign in</button>
      </form>
    </div>
  );
}
