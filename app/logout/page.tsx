 'use client';
import {useState} from 'react';import {supabaseBrowser} from '@/lib/supabase/browser';
export default function Logout(){const[error,setError]=useState('');return <main className="boot"><h1>Cerrar sesión</h1><p>Termina el acceso a Kros Operations en este dispositivo.</p>{error&&<p role="alert">{error}</p>}<button className="primary" onClick={async()=>{const{error}=await supabaseBrowser().auth.signOut();if(error)setError('No se pudo cerrar la sesión. Intenta otra vez.');else window.location.assign('/');}}>Cerrar sesión</button><a href="/">Volver</a></main>}
