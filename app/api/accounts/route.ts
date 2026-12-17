import {proxy} from '@/lib/api-proxy';
export const dynamic='force-dynamic';
export const GET=(req:Request)=>proxy(req,'accounts');
export const POST=(req:Request)=>proxy(req,'accounts');
