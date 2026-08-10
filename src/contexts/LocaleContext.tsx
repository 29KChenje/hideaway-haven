"use client";
import React, { createContext, useContext, useEffect, useState } from 'react';
import en from '../locales/en.json';
import af from '../locales/af.json';
import xh from '../locales/xh.json';

type LocaleKey = 'en' | 'af' | 'xh';

const messages: Record<LocaleKey, any> = { en, af, xh };

const LocaleContext = createContext({
  locale: 'en' as LocaleKey,
  t: (k: string) => k,
  setLocale: (l: LocaleKey) => {}
});

export const useLocale = () => useContext(LocaleContext);

export function LocaleProvider({ children }:{children: React.ReactNode}){
  const [locale, setLocale] = useState<LocaleKey>('en');
  useEffect(()=>{
    const saved = (typeof window !== 'undefined') && localStorage.getItem('locale');
    if(saved === 'en' || saved === 'af' || saved === 'xh') setLocale(saved);
  },[]);
  const setLocaleAndPersist = (l: LocaleKey)=>{
    setLocale(l);
    if(typeof window !== 'undefined') localStorage.setItem('locale', l);
  };
  const t = (key:string)=>{
    const parts = key.split('.');
    let cur:any = messages[locale];
    for(const p of parts){ if(!cur) return key; cur = cur[p]; }
    return cur || key;
  };
  return (
    <LocaleContext.Provider value={{ locale, t, setLocale: setLocaleAndPersist }}>
      {children}
    </LocaleContext.Provider>
  );
}

export default LocaleContext;
