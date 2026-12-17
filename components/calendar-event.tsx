'use client';
import {useEffect,useRef,useState,type CSSProperties,type MouseEvent,type ReactNode} from 'react';
import {createPortal} from 'react-dom';
import {MoreHorizontal,Eye,Trash2} from 'lucide-react';
import type {Service} from '@/lib/domain';

export function CalendarEvent({service,label,className,style,children,onOpen,onRemove}:{service:Service;label:string;className:string;style:CSSProperties;children:ReactNode;onOpen:()=>void;onRemove?:()=>void}){
 const [menu,setMenu]=useState<{left:number;top:number}|null>(null);
 const trigger=useRef<HTMLButtonElement>(null),panel=useRef<HTMLDivElement>(null);
 const removable=service.status==='Programado';
 function openMenu(e:MouseEvent<HTMLElement>){
  if(!onRemove)return;
  e.preventDefault();e.stopPropagation();
  const rect=trigger.current!.getBoundingClientRect();
  const x=e.type==='contextmenu'?e.clientX:rect.right-240;
  const y=e.type==='contextmenu'?e.clientY:rect.bottom+4;
  setMenu({left:Math.max(8,Math.min(x,window.innerWidth-248)),top:Math.max(8,Math.min(y,window.innerHeight-180))});
 }
 useEffect(()=>{
  if(!menu)return;
  panel.current?.querySelector<HTMLButtonElement>('button')?.focus();
  const outside=(e:PointerEvent)=>{if(!panel.current?.contains(e.target as Node)&&!trigger.current?.contains(e.target as Node))setMenu(null)};
  const dismiss=()=>setMenu(null);
  const key=(e:KeyboardEvent)=>{
   if(e.key==='Escape'){e.preventDefault();e.stopPropagation();setMenu(null);trigger.current?.focus()}
   if(e.key==='Tab')setMenu(null);
   if(['ArrowDown','ArrowUp','Home','End'].includes(e.key)&&panel.current?.contains(document.activeElement)){
    e.preventDefault();const items=Array.from(panel.current.querySelectorAll<HTMLButtonElement>('button:not(:disabled)'));const index=items.indexOf(document.activeElement as HTMLButtonElement);
    const next=e.key==='Home'?0:e.key==='End'?items.length-1:(index+(e.key==='ArrowDown'?1:-1)+items.length)%items.length;items[next]?.focus();
   }
  };
  document.addEventListener('pointerdown',outside);document.addEventListener('keydown',key,true);window.addEventListener('resize',dismiss);window.addEventListener('scroll',dismiss,true);
  return()=>{document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',key,true);window.removeEventListener('resize',dismiss);window.removeEventListener('scroll',dismiss,true)};
 },[menu]);
 return <div className={className+' calendar-event-card'+(onRemove?' has-actions':'')} style={style} onContextMenu={openMenu}>
  <button type="button" className="calendar-event-open" onClick={onOpen} title={label}>{children}</button>
  {onRemove&&<button ref={trigger} type="button" className="calendar-event-more" aria-label={'Opciones de '+label} aria-haspopup="menu" aria-expanded={!!menu} onClick={e=>menu?setMenu(null):openMenu(e)}><MoreHorizontal size={18}/></button>}
  {menu&&createPortal(<div ref={panel} className="calendar-event-menu" role="menu" aria-label={'Acciones de '+label} style={menu}>
   <button type="button" role="menuitem" onClick={()=>{setMenu(null);onOpen()}}><Eye size={16}/>Ver servicio</button>
   <button type="button" role="menuitem" className="danger-text" disabled={!removable} onClick={()=>{setMenu(null);onRemove?.()}}><Trash2 size={16}/>Eliminar de agenda</button>
   {!removable&&<small>Solo se pueden eliminar servicios programados.</small>}
  </div>,document.body)}
 </div>;
}
