import {proxy} from '@/lib/api-proxy';
export const dynamic='force-dynamic';
export const maxDuration=60;
export const GET=(req:Request)=>proxy(req,'ops');
export const POST=(req:Request)=>proxy(req,'ops');
