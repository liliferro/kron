import {createBrowserClient} from '@supabase/ssr';
export function supabaseBrowser(){return createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!);}
// Direct upload avoids the Vercel Function request-size limit. Edge validates the session and file.
export async function uploadPhoto(path:string,file:File){const supabase=supabaseBrowser();const {data}=await supabase.auth.getSession();if(!data.session)throw Error('Inicia sesión para subir fotos.');return fetch(process.env.NEXT_PUBLIC_SUPABASE_URL+'/functions/v1/kros-operations/photos'+path,{method:'POST',headers:{'Content-Type':file.type,apikey:process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,Authorization:'Bearer '+data.session.access_token},body:file});}
