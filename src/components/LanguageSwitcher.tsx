"use client";
import React from 'react';
import { useLocale } from '../contexts/LocaleContext';

export default function LanguageSwitcher(){
  const { locale, setLocale } = useLocale();
  return (
    <div className="flex items-center gap-2">
      <button aria-pressed={locale==='en'} onClick={()=>setLocale('en')} className="text-sm px-2 py-1">EN</button>
      <button aria-pressed={locale==='af'} onClick={()=>setLocale('af')} className="text-sm px-2 py-1">AF</button>
      <button aria-pressed={locale==='xh'} onClick={()=>setLocale('xh')} className="text-sm px-2 py-1">XH</button>
    </div>
  );
}
