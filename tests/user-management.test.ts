import test from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {createElement,act} from 'react';
import {seedState} from '../lib/domain.ts';

// Exercise the actual operations page and worker dialog without production accounts.
const dom=new JSDOM('<div id="root"></div>',{url:'https://kros.test/operations'});
Object.assign(globalThis,{window:dom.window,document:dom.window.document,HTMLElement:dom.window.HTMLElement,FormData:dom.window.FormData,IS_REACT_ACT_ENVIRONMENT:true,requestAnimationFrame:(fn:()=>void)=>{fn();return 0}});
let scrolls=0;
dom.window.HTMLElement.prototype.scrollIntoView=()=>{scrolls++};
const {createRoot}=await import('react-dom/client');
const {default:App}=await import('../components/operations-app.tsx');
const {UserManagement}=await import('../components/user-management.tsx');
const originalFetch=globalThis.fetch;
const host=document.getElementById('root')!;
function button(name:string){const b=Array.from(host.querySelectorAll('button')).find(b=>b.textContent?.trim()===name);assert.ok(b,'Missing button '+name);return b;}
function field(label:string){const l=Array.from(host.querySelectorAll('label')).find(l=>l.querySelector('span')?.textContent===label);assert.ok(l,'Missing field '+label);return l.querySelector('input,select') as HTMLInputElement|HTMLSelectElement;}
async function click(name:string){await act(async()=>button(name).click());}
async function fill(input:HTMLInputElement|HTMLSelectElement,value:string){await act(async()=>{const proto=input.tagName==='SELECT'?dom.window.HTMLSelectElement.prototype:dom.window.HTMLInputElement.prototype;Object.getOwnPropertyDescriptor(proto,'value')!.set!.call(input,value);input.dispatchEvent(new dom.window.Event(input.tagName==='SELECT'?'change':'input',{bubbles:true}));});}
async function submit(form:HTMLFormElement){await act(async()=>{form.dispatchEvent(new dom.window.Event('submit',{bubbles:true,cancelable:true}));});}

test('empty team can create a worker from Users and save the linked account without losing the email',async()=>{
 const state=seedState();state.workers=[];state.services=[];state.alerts=[];
 const writes:any[]=[];let revision=0;
 globalThis.fetch=async(input,init)=>{const url=String(input);assert.ok(url.startsWith('/api/'),'No external requests');
  if(init?.method==='POST'){const body=JSON.parse(String(init.body));writes.push(body);
   if(url.startsWith('/api/ops')){assert.equal(body.action,'worker');state.workers.push({...body.payload,id:'new-worker'});revision++;return Response.json({state,revision,result:'new-worker'});}
   assert.equal(url,'/api/accounts');return Response.json({ok:true});
  }
  if(url==='/api/accounts')return Response.json({members:[]});
  return Response.json({state,revision,user:{email:'admin@example.com',role:'owner'},capabilities:{},members:[],audit:[]});
 };
 const root=createRoot(host);
 try{
  await act(async()=>root.render(createElement(App)));
  await click('Usuarios');
  assert.match(host.textContent!,/Todavía no hay trabajadores activos/);
  await click('Nuevo usuario');
  assert.ok(scrolls>0);assert.equal(document.activeElement,field('Correo de acceso'));
  await fill(field('Correo de acceso'),'worker@example.com');
  await submit(host.querySelector('.user-management form')!);
  assert.equal(writes.length,0);assert.match(host.textContent!,/Crea o selecciona un trabajador activo/);
  await click('Crear trabajador');
  const dialog=host.querySelector('[role=dialog]')!;
  assert.equal((dialog.querySelector('[name=email]') as HTMLInputElement).value,'worker@example.com');
  await fill(dialog.querySelector('[name=name]')!,'Prueba de trabajador');
  await fill(dialog.querySelector('[name=vehicle]')!,'Auto propio / Independiente');
  await submit(dialog.querySelector('form')!);
  assert.equal(host.querySelector('[role=dialog]'),null);
  assert.equal(field('Trabajador vinculado').value,'new-worker');
  assert.equal(writes[0].payload.vehicle,'Auto propio / Independiente');
  assert.equal(field('Correo de acceso').value,'worker@example.com');
  await submit(host.querySelector('.user-management form')!);
  assert.deepEqual(writes[1],{action:'save',email:'worker@example.com',role:'cleaner',workerId:'new-worker',active:true});
  assert.match(host.textContent!,/Usuario guardado/);
 }finally{await act(async()=>root.unmount());}
});

test('administrator account does not require a worker and demo cannot create accounts',async()=>{
 const writes:any[]=[];
 globalThis.fetch=async(_input,init)=>{if(init?.method==='POST'){writes.push(JSON.parse(String(init.body)));return Response.json({ok:true})}return Response.json({members:[]});};
 const root=createRoot(host);const props={workers:[],currentEmail:'admin@example.com',demo:false,onCreateWorker:()=>assert.fail('Admin does not create worker')};
 try{
  await act(async()=>root.render(createElement(UserManagement,props)));
  await fill(field('Correo de acceso'),'another@example.com');await fill(field('Nivel de usuario'),'owner');
  await submit(host.querySelector('form')!);
  assert.equal(writes[0].role,'owner');assert.equal(writes[0].workerId,'');
  await act(async()=>root.render(createElement(UserManagement,{...props,demo:true})));
  assert.equal(host.querySelector('form'),null);assert.match(host.textContent!,/únicamente en la operación real/);
 }finally{await act(async()=>root.unmount());}
});

test('administrator adds and edits a catalog checklist and can select the new service when scheduling',async()=>{
 const state=seedState();const writes:any[]=[];
 globalThis.fetch=async(input,init)=>{assert.ok(String(input).startsWith('/api/'));
  if(init?.method==='POST'){const body=JSON.parse(String(init.body));writes.push(body);assert.equal(body.action,'catalogSave');const {rate,id,...entry}=body.payload;const key=id||'custom-test';state.catalog={...state.catalog,[key]:entry};state.settings.rates[key]=rate;return Response.json({state,revision:writes.length,result:key});}
  return Response.json({state,revision:0,user:{email:'admin@example.com',role:'owner'},capabilities:{},members:[],audit:[]});
 };
 const root=createRoot(host);
 try{
  await act(async()=>root.render(createElement(App)));await click('Servicios y checklists');await click('Nuevo tipo de servicio');
  await fill(field('Nombre del servicio'),'Oficinas');await fill(field('Tarifa base · USD / 2,000 ft²'),'250');await fill(field('Nombre de sección 1'),'Escritorios');await fill(field('Tarea 1.1'),'Limpiar superficies');
  await click('Agregar tarea a sección 1');await fill(field('Tarea 1.2'),'Vaciar papeleras');
  await click('Guardar servicio y checklist');
  assert.equal(writes.length,1);assert.equal(writes[0].payload.groups[0].items.length,2);assert.match(host.querySelector('.catalog-layout')!.textContent!,/Oficinas/);
  await click('Editar servicio y checklist');await fill(field('Tarea 1.1'),'Desinfectar superficies');await click('Guardar servicio y checklist');assert.equal(writes[1].payload.id,'custom-test');
  await click('Agenda');await click('Nuevo servicio');const choices=Array.from(field('Tipo de limpieza').querySelectorAll('option'));assert.ok(choices.some(x=>x.textContent==='Oficinas'&&x.value==='custom-test'));
 }finally{await act(async()=>root.unmount());}
});
test('worker catalog and public demo never show editing controls',async()=>{
 const {ServiceCatalog}=await import('../components/service-scope.tsx');const root=createRoot(host);
 try{await act(async()=>root.render(createElement(ServiceCatalog,{s:seedState(),canEdit:false,onSave:async()=>{assert.fail('Read-only catalog');}})));assert.equal(Array.from(host.querySelectorAll('button')).some(x=>x.textContent?.includes('Editar servicio')),false);assert.equal(Array.from(host.querySelectorAll('button')).some(x=>x.textContent?.includes('Nuevo tipo')),false);}finally{await act(async()=>root.unmount());}
});

test('quote imports supplied property facts, recalculates, and remains usable without an address',async()=>{
 const {QuoteForm}=await import('../components/quote-form.tsx');const root=createRoot(host);const submitted:any[]=[];
 try{
  await act(async()=>root.render(createElement(QuoteForm,{s:seedState(),busy:false,onSubmit:p=>submitted.push(p)})));
  assert.equal(button('Guardar cotización').disabled,true);assert.equal(field('Superficie · pies cuadrados (ft²)').value,'');
  await fill(field('Dirección de la propiedad · opcional'),'123 Example Rd, Atlanta GA 30345');
  const textarea=host.querySelector('textarea')!;
  await act(async()=>{Object.getOwnPropertyDescriptor(dom.window.HTMLTextAreaElement.prototype,'value')!.set!.call(textarea,'4 beds 3 baths 2,076 sqft');textarea.dispatchEvent(new dom.window.Event('input',{bubbles:true}));});
  await click('Rellenar medidas desde el texto');
  assert.equal(field('Superficie · pies cuadrados (ft²)').value,'2076');assert.equal(field('Habitaciones').value,'4');assert.equal(field('Baños').value,'3');
  await submit(host.querySelector('form')!);assert.equal(submitted[0].sqft,2076);assert.equal(submitted[0].property.method,'pasted');assert.equal(submitted[0].address,'123 Example Rd, Atlanta GA 30345');
  await fill(field('Dirección de la propiedad · opcional'),'');await fill(field('Superficie · pies cuadrados (ft²)'),'2500');
  await submit(host.querySelector('form')!);assert.equal(submitted[1].address,'');assert.equal(submitted[1].sqft,2500);assert.equal(submitted[1].property.edited,true);
 }finally{await act(async()=>root.unmount());}
});

test('calendar menu supports tap and right click; deletion requires confirmation and hides only that visit',async()=>{
 const state=seedState();const target=state.services.find(t=>t.status==='Programado')!;const writes:any[]=[];
 globalThis.fetch=async(_input,init)=>{
  if(init?.method==='POST'){const body=JSON.parse(String(init.body));writes.push(body);assert.equal(body.action,'cancel');state.services.find(t=>t.id===body.payload.id)!.status='Cancelado';return Response.json({state,revision:writes.length});}
  return Response.json({state,revision:0,user:{email:'admin@example.com',role:'owner'},capabilities:{},members:[],audit:[]});
 };
 const root=createRoot(host);
 try{
  await act(async()=>root.render(createElement(App)));await click('Agenda');
  const client=state.clients.find(c=>c.id===target.clientId)!;
  const card=()=>Array.from(host.querySelectorAll('.time-event')).find(c=>c.textContent?.includes(client.name)&&c.textContent?.includes(target.time))!;
  await act(async()=>{(card().querySelector('.calendar-event-more') as HTMLButtonElement).click()});
  assert.ok(document.querySelector('[role=menu]'));assert.equal(document.activeElement?.textContent,'Ver servicio');
  await act(async()=>{document.dispatchEvent(new dom.window.KeyboardEvent('keydown',{key:'Escape',bubbles:true}))});assert.equal(document.querySelector('[role=menu]'),null);assert.equal(document.activeElement,card().querySelector('.calendar-event-more'));
  await act(async()=>{card().dispatchEvent(new dom.window.MouseEvent('contextmenu',{bubbles:true,cancelable:true,clientX:200,clientY:100}))});
  const remove=()=>Array.from(document.querySelectorAll<HTMLButtonElement>('[role=menuitem]')).find(b=>b.textContent==='Eliminar de agenda')!;
  await act(async()=>remove().click());assert.match(host.querySelector('[role=dialog]')!.textContent!,/Solo se aplicará a esta visita/);assert.equal(writes.length,0);
  await click('Conservar servicio');assert.ok(card());assert.equal(writes.length,0);
  await act(async()=>{(card().querySelector('.calendar-event-more') as HTMLButtonElement).click()});await act(async()=>remove().click());await click('Eliminar de agenda');
  assert.equal(writes.length,1);assert.equal(writes[0].payload.id,target.id);assert.equal(card(),undefined);assert.ok(state.services.find(t=>t.id===target.id));
  await click('Mes');assert.ok(host.querySelector('.month-event .calendar-event-more'));
 }finally{await act(async()=>root.unmount());}
});

test('calendar workers have no delete menu and completed visits cannot be removed',async()=>{
 const {CalendarEvent}=await import('../components/calendar-event.tsx');const root=createRoot(host);const service=seedState().services[0];const props={service:{...service,status:'Completado' as const},label:'Test visit',className:'time-event',style:{},onOpen:()=>{},children:'Test visit'};
 try{
  await act(async()=>root.render(createElement(CalendarEvent,props)));assert.equal(host.querySelector('.calendar-event-more'),null);
  await act(async()=>root.render(createElement(CalendarEvent,{...props,onRemove:()=>assert.fail('Cannot remove completed')})));
  await act(async()=>{(host.querySelector('.calendar-event-more') as HTMLButtonElement).click()});
  const remove=Array.from(document.querySelectorAll<HTMLButtonElement>('[role=menuitem]')).find(b=>b.textContent==='Eliminar de agenda')!;assert.equal(remove.disabled,true);
 }finally{await act(async()=>root.unmount());}
});
test.after(()=>{globalThis.fetch=originalFetch;dom.window.close()});
