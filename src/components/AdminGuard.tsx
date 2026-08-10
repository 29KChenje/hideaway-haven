"use client";
import React, { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AdminGuard({ children }:{children: React.ReactNode}){
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(()=>{
    if (!auth) {
      setUser(null);
      setLoading(false);
      return;
    }

    const unsub = onAuthStateChanged(auth, (u)=>{
      setUser(u);
      setLoading(false);
    });
    return ()=> unsub();
  },[]);

  if(loading) return <div className="p-6">Loading...</div>;
  if(!user) return (
    <div className="container mx-auto px-6 py-12">
      <p className="text-red-600">You must be logged in as an admin to view this page.</p>
      <p className="mt-2">Please <Link href="/admin/login" className="text-haven underline">sign in</Link> to continue.</p>
    </div>
  );

  return <>{children}</>;
}
