import {supabaseServer} from '@/lib/supabase/server';
import {NextResponse} from 'next/server';
export async function GET(req:Request){const url=new URL(req.url),code=url.searchParams.get('code');if(code){const supabase=await supabaseServer();const {error}=await supabase.auth.exchangeCodeForSession(code);if(!error)return NextResponse.redirect(new URL(url.searchParams.get('next')==='password'?'/account/password':'/operations',url.origin));}return NextResponse.redirect(new URL('/login?error=expired',url.origin));}
