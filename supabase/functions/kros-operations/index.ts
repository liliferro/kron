import * as accounts from './accounts-route.ts';
import * as ops from './ops-route.ts';
import * as photos from './photos-route.ts';
import * as integrations from './integrations-route.ts';
const cors={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'authorization, apikey, content-type, x-client-info','Access-Control-Allow-Methods':'GET, POST, OPTIONS','Cache-Control':'no-store'};
Deno.serve(async(req:Request)=>{
 if(req.method==='OPTIONS')return new Response(null,{status:204,headers:cors});
 const path=new URL(req.url).pathname.split('/').pop();
 const route=path==='accounts'?accounts:path==='photos'?photos:path==='integrations'?integrations:path==='ops'||path==='kros-operations'?ops:null;
 if(!route||!['GET','POST'].includes(req.method))return Response.json({error:'Ruta no encontrada'},{status:404,headers:cors});
 try{const response=await route[req.method as 'GET'|'POST'](req);const headers=new Headers(response.headers);for(const [k,v] of Object.entries(cors))headers.set(k,v);return new Response(response.body,{status:response.status,headers});}
 catch{ return Response.json({error:'Servicio temporalmente no disponible.'},{status:503,headers:cors}); }
});
