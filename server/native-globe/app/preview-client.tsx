"use client";
import {useEffect} from "react";
import dynamic from "next/dynamic";
const Home=dynamic(()=>import("@/components/portfolio/home-page").then(m=>m.HomePage),{ssr:false});
export default function Client(){useEffect(()=>{const handler=(e:MessageEvent)=>{if(e.source!==parent||!['http://localhost:3000','http://127.0.0.1:3000',process.env.NEXT_PUBLIC_FF_STUDIO_ORIGIN||''].filter(Boolean).includes(e.origin))return;const k=e.data?.ffSection;if(typeof k!=='string')return;const id=({identity:'home',projects:'work',additional:'additional'} as Record<string,string>)[k]||k;document.getElementById(id)?.scrollIntoView({behavior:'smooth'})};window.addEventListener('message',handler);return()=>window.removeEventListener('message',handler)},[]);return <Home/>}
