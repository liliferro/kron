import {actor,db,checked,readState,errorResponse} from './server.ts';
import {z} from 'zod';
const email=z.string().trim().email().transform(v=>v.toLowerCase());
export async function GET(req:Request){try{const user=await actor(req);if(new URL(req.url).searchParams.get('self')==='1')return Response.json({user});if(user.role!=='owner')throw Error('FORBIDDEN:Solo administración puede gestionar usuarios.');const members=await checked(db.from('members').select('email,role,worker_id,active,updated_at').order('created_at'));return Response.json({members});}catch(e){return errorResponse(e)}}
export async function POST(req:Request){try{
 const user=await actor(req);if(user.role!=='owner')throw Error('FORBIDDEN:Solo administración puede gestionar usuarios.');
 const raw=await req.text();if(raw.length>10000)throw Error('Solicitud demasiado grande.');const p=JSON.parse(raw);
 if(p.action==='save'){
 const d=z.object({email,role:z.enum(['owner','cleaner']),workerId:z.string().max(100).nullable().optional(),active:z.boolean()}).parse(p);
 if(d.email===user.email)throw Error('No puedes modificar tus propios permisos.');
 await readState('live');
 const{error}=await db.rpc('manage_member',{p_actor:user.email,p_email:d.email,p_role:d.role,p_worker:d.role==='cleaner'?d.workerId:null,p_active:d.active});
 if(error){if(error.message.includes('worker'))throw Error('Selecciona un trabajador activo de la operación real.');if(error.message.includes('self'))throw Error('No puedes modificar tus propios permisos.');throw Error('No se pudo guardar el usuario. Actualiza e intenta nuevamente.');}
 return Response.json({ok:true});
 }
 if(p.action==='activation'){
 const targetEmail=email.parse(p.email);if(targetEmail===user.email)throw Error('Usa la recuperación de contraseña para tu propia cuenta.');
 const target=await checked(db.from('members').select('email,active').eq('email',targetEmail).maybeSingle());if(!target?.active)throw Error('Guarda y activa el usuario antes de generar su enlace.');
 // Generates a one-time link only. It never sends email or stores the token in application records.
 let link=await db.auth.admin.generateLink({type:'invite',email:targetEmail});
 if(link.error&&['email_exists','user_already_exists'].includes(link.error.code||''))link=await db.auth.admin.generateLink({type:'magiclink',email:targetEmail});
 if(link.error||!link.data.properties?.hashed_token)throw Error('No se pudo generar el enlace de activación. Intenta nuevamente.');
 const token=link.data.properties.hashed_token,type=link.data.properties.verification_type;
 if(!['invite','magiclink'].includes(type))throw Error('No se pudo preparar la activación.');
 return Response.json({path:'/auth/activate?token_hash='+encodeURIComponent(token)+'&type='+type},{headers:{'Cache-Control':'no-store'}});
 }
 throw Error('Acción no reconocida.');
 }catch(e){if(e instanceof z.ZodError)return Response.json({error:'Completa el correo, perfil y trabajador correctamente.'},{status:400});return errorResponse(e)}}
