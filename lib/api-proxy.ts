import {supabaseServer} from './supabase/server';
export async function proxy(req:Request,endpoint:string){
 if(req.method!=='GET'&&req.headers.get('origin')&&req.headers.get('origin')!==new URL(req.url).origin)return Response.json({error:'Origen no permitido'},{status:403});
 try{
 const supabase=await supabaseServer();const {data}=await supabase.auth.getSession();
 const headers=new Headers({apikey:process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!});
 // The Edge backend independently verifies this token using Auth.getUser.
 if(data.session)headers.set('Authorization','Bearer '+data.session.access_token);
 if(req.headers.get('content-type'))headers.set('Content-Type',req.headers.get('content-type')!);
 if(Number(req.headers.get('content-length')||0)>1000000&&endpoint!=='photos')return Response.json({error:'Solicitud demasiado grande'},{status:413});
 const response=await fetch(process.env.NEXT_PUBLIC_SUPABASE_URL+'/functions/v1/kros-operations/'+endpoint+new URL(req.url).search,{method:req.method,headers,body:req.method==='GET'?undefined:await req.arrayBuffer(),cache:'no-store',signal:AbortSignal.timeout(45000)});
 return new Response(response.body,{status:response.status,headers:{'Content-Type':response.headers.get('content-type')||'application/json','Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'}});
 }catch{return Response.json({error:'No fue posible conectar. Intenta nuevamente.'},{status:503});}
}
