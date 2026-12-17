 'use client';
import {useEffect,useState,type FormEvent} from 'react';
import {Eye,EyeOff,ArrowRight,LockKeyhole} from 'lucide-react';
import {AuthShell} from '@/components/auth-shell';
import {supabaseBrowser} from '@/lib/supabase/browser';
type Mode='login'|'recover'|'activate';
export default function Login(){
 const[email,setEmail]=useState(''),[password,setPassword]=useState(''),[show,setShow]=useState(false),[busy,setBusy]=useState(false),[message,setMessage]=useState(''),[error,setError]=useState(''),[mode,setMode]=useState<Mode>('login');
 useEffect(()=>{const params=new URLSearchParams(window.location.search);if(params.has('error'))setError('El enlace venció o ya se usó. Solicita uno nuevo.');supabaseBrowser().auth.getSession().then(async({data})=>{if(data.session){const r=await fetch('/api/accounts?self=1');if(r.ok)window.location.replace('/operations');}}).catch(()=>{});},[]);
 function changeMode(value:Mode){setMode(value);setError('');setMessage('');setPassword('')}
 async function submit(e:FormEvent){e.preventDefault();if(busy)return;setBusy(true);setError('');setMessage('');try{const auth=supabaseBrowser().auth;
 if(mode==='login'){
 const{error}=await auth.signInWithPassword({email:email.trim().toLowerCase(),password});if(error)throw Error(error.status===429?'Demasiados intentos. Espera unos minutos.':'No pudimos iniciar sesión. Revisa tu correo y contraseña.');
 const response=await fetch('/api/accounts?self=1');const result=await response.json();if(!response.ok){await auth.signOut({scope:'local'});throw Error(result.error||'Tu cuenta no tiene acceso activo.');}window.location.assign('/operations');return;
 }
 const emailAddress=email.trim().toLowerCase();const redirectTo=window.location.origin+'/auth/callback?next=password';
 const result=mode==='recover'?await auth.resetPasswordForEmail(emailAddress,{redirectTo}):await auth.signInWithOtp({email:emailAddress,options:{emailRedirectTo:redirectTo,shouldCreateUser:true}});
 if(result.error)throw Error('No se pudo enviar el correo. Intenta más tarde o pide a administración un enlace de activación.');
 setMessage('Revisa tu correo y abre el enlace en este mismo navegador. Si no llega, contacta a administración.');
 }catch(e){setError((e as Error).message)}finally{setBusy(false)}}
 return <AuthShell><div className="auth-icon"><LockKeyhole size={24}/></div><div className="eyebrow">BIENVENIDO A KROS</div><h2>{mode==='login'?'Iniciar sesión':mode==='recover'?'Recupera tu acceso':'Crea tu contraseña'}</h2><p className="auth-intro">{mode==='login'?'Entra con el correo y la contraseña de tu cuenta.':mode==='recover'?'Te enviaremos un enlace para elegir una nueva contraseña.':'Si administración ya autorizó tu correo, solicita un enlace de activación.'}</p><form onSubmit={submit}><label className="field"><span>Correo electrónico</span><input name="email" type="email" required autoComplete="username" placeholder="tu@correo.com" value={email} onChange={e=>setEmail(e.target.value)} disabled={busy}/></label>{mode==='login'&&<label className="field"><span>Contraseña</span><div className="password-field"><input name="password" type={show?'text':'password'} required autoComplete="current-password" placeholder="Tu contraseña" value={password} onChange={e=>setPassword(e.target.value)} disabled={busy}/><button type="button" aria-label={show?'Ocultar contraseña':'Mostrar contraseña'} onClick={()=>setShow(!show)}>{show?<EyeOff size={18}/>:<Eye size={18}/>}</button></div></label>}{error&&<p className="error" role="alert">{error}</p>}{message&&<p className="notice" role="status">{message}</p>}<button className="primary auth-submit" disabled={busy}>{busy?'Un momento…':mode==='login'?'Entrar':mode==='recover'?'Enviar enlace':'Solicitar activación'}{!busy&&<ArrowRight size={18}/>}</button></form>{mode==='login'?<div className="auth-links"><button onClick={()=>changeMode('recover')}>Olvidé mi contraseña</button><button onClick={()=>changeMode('activate')}>Crear mi primera contraseña</button></div>:<div className="auth-links"><button onClick={()=>changeMode('login')}>Volver a iniciar sesión</button></div>}<div className="auth-demo"><span>¿Quieres conocer la plataforma?</span><a href="/demo">Explorar demostración <ArrowRight size={15}/></a></div></AuthShell>
}
