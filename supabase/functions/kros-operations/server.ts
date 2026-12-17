import {createClient} from '@supabase/supabase-js';
import {blankState, seedState, type State} from './domain.ts';
const secret = JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS') || '{}').default || Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
if (!secret) throw Error('Missing backend configuration');
export const db=createClient(Deno.env.get('SUPABASE_URL')!,secret,{auth:{persistSession:false,autoRefreshToken:false}});
export async function checked<T>(query:PromiseLike<{data:T;error:any}>):Promise<T>{const {data,error}=await query;if(error){console.error('Database operation failed',error.code);throw Error('No se pudo guardar o consultar la información.');}return data;}
export type Member={email:string;role:string;worker_id:string|null;active?:boolean};
export async function actor(req:Request):Promise<Member>{
 const token=req.headers.get('authorization')?.match(/^Bearer (.+)$/i)?.[1];
 if(!token)throw Error('AUTH:Inicia sesión para continuar.');
 const {data,error}=await db.auth.getUser(token);
 if(error||!data.user?.email||!data.user.email_confirmed_at)throw Error('AUTH:La sesión no es válida. Inicia sesión nuevamente.');
 const member=await checked(db.from('members').select('email,role,worker_id,active').eq('email',data.user.email.toLowerCase()).maybeSingle());
 if(!member||member.active===false)throw Error('FORBIDDEN:Tu cuenta no tiene acceso activo. Contacta a administración.');
 if(!['owner','cleaner','supervisor','client'].includes(member.role))throw Error('FORBIDDEN:Perfil no autorizado.');
 if(member.role==='cleaner'&&!member.worker_id)throw Error('FORBIDDEN:Tu cuenta no está vinculada a un trabajador. Contacta a administración.');
 return member;
}
export async function readState(space:string){
 let row=await checked(db.from('workspaces').select('data,revision').eq('id',space).maybeSingle());
 if(!row){await checked(db.from('workspaces').upsert({id:space,data:space==='demo'?seedState():blankState()},{onConflict:'id',ignoreDuplicates:true}));row=await checked(db.from('workspaces').select('data,revision').eq('id',space).single());}
 if(!row)throw Error("No se encontró el espacio de trabajo.");
 const state=row.data as State;
 if(['Naive Cleaning','Naive Cleaning Operations','Naive · Cleaning Operations','Naive'].includes(state.settings.company))state.settings.company='Kros Operations';
 state.settings.rates['Airbnb profunda']??=state.settings.rates.Profunda;
 return {state,revision:row.revision as number};
}
export type MemberChange={email:string;role?:string;worker_id?:string|null;remove?:boolean};
export async function saveState(space:string,state:State,revision:number,who:string,action:string,entity='',memberChange:MemberChange|null=null){
 const {data,error}=await db.rpc('save_workspace',{p_space:space,p_data:state,p_revision:revision,p_actor:who,p_action:action,p_entity:entity,p_member_change:memberChange});
 if(error){console.error('Workspace save failed',error.code);throw Error('No se pudieron guardar los cambios.');}
 if(!data)throw Error('CONFLICT:Los datos cambiaron en otra ventana. Recarga y vuelve a intentar.');
}
// Bearer-token authentication; this endpoint never uses browser cookies.
export function checkOrigin(_req:Request){}
const storage=db.storage.from('service-photos');
export const env={
 TWILIO_ACCOUNT_SID:Deno.env.get('TWILIO_ACCOUNT_SID'),
TWILIO_AUTH_TOKEN:Deno.env.get('TWILIO_AUTH_TOKEN'),
TWILIO_FROM:Deno.env.get('TWILIO_FROM'),
GOOGLE_CLIENT_ID:Deno.env.get('GOOGLE_CLIENT_ID'),
GOOGLE_CLIENT_SECRET:Deno.env.get('GOOGLE_CLIENT_SECRET'),
GOOGLE_REFRESH_TOKEN:Deno.env.get('GOOGLE_REFRESH_TOKEN'),
GOOGLE_CALENDAR_ID:Deno.env.get('GOOGLE_CALENDAR_ID'),
 BUCKET:{
 async put(key:string,body:ArrayBuffer,options:{httpMetadata:{contentType:string};customMetadata:Record<string,string>}){await checked(storage.upload(key,body,{contentType:options.httpMetadata.contentType,metadata:options.customMetadata,upsert:false}));},
 async head(key:string){const {data,error}=await storage.info(key);if(error)return null;return data;},
 async get(key:string){const {data,error}=await storage.download(key);if(error)return null;return {body:data.stream(),httpMetadata:{contentType:data.type}};}
 }
};
export function projectState(s:State,role:string,workerId?:string|null){if(role==='owner')return s;const state=structuredClone(s);if(role==='client'){state.services=state.services.filter(t=>t.clientId===workerId).map(t=>({...t,notes:'',issues:undefined,photos:[],incidents:[],workerIds:[],payroll:{},review:undefined}));state.clients=state.clients.filter(c=>c.id===workerId);state.workers=[];state.quotes=state.quotes.filter(q=>q.clientId===workerId&&q.status!=='Borrador');state.messages=[];state.alerts=[];state.requests=(state.requests||[]).filter(r=>r.clientId===workerId);state.settings={...state.settings,rates:{},templates:{}};return state;}if(role==='cleaner'){state.services=state.services.filter(t=>t.workerIds.includes(workerId||''));state.clients=state.clients.filter(c=>state.services.some(t=>t.clientId===c.id)).map(c=>({...c,email:'',phone:'',smsConsent:false,notes:''}));state.workers=state.workers.filter(w=>w.id===workerId);state.alerts=state.alerts.filter(a=>state.services.some(t=>t.id===a.serviceId));}state.services=state.services.map(t=>({...t,price:0,payment:undefined,payroll:{},googleEventId:undefined}));state.workers=state.workers.map(w=>({...w,rate:0}));state.requests=[];state.quotes=[];state.messages=[];state.settings={...state.settings,zelle:'',venmo:'',reviewUrl:'',rates:{},templates:{}};return state;}
export function errorResponse(e:unknown){const msg=e instanceof Error?e.message:'Ocurrió un error.';return Response.json({error:msg.replace(/^(AUTH|FORBIDDEN|CONFLICT):/,'')},{status:msg.startsWith('AUTH:')?401:msg.startsWith('FORBIDDEN:')?403:msg.startsWith('CONFLICT:')?409:400});}
