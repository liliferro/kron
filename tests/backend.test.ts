import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {seedState} from '../lib/domain.ts';
let state=seedState(),revision=0,writes=0;
const member={email:'owner@example.com',role:'owner',worker_id:null as string|null,active:true};
Object.assign(globalThis,{Deno:{env:{get:(key:string)=>({SUPABASE_URL:'https://test.invalid',SUPABASE_SECRET_KEYS:'{"default":"test-only-server-key"}'} as Record<string,string>)[key]}}});
const nativeFetch=globalThis.fetch;
globalThis.fetch=async(input:RequestInfo|URL,init?:RequestInit)=>{
 const url=new URL(String(input)),headers=new Headers(init?.headers),method=init?.method||'GET';
 assert.equal(url.hostname,'test.invalid','Tests must never use a live backend');
 if(url.pathname==='/auth/v1/user'){
  if(headers.get('authorization')!=='Bearer valid-test-session')return Response.json({message:'Invalid session'},{status:401});
  return Response.json({id:'test-user',email:member.email,email_confirmed_at:'2026-12-16T00:00:00Z',app_metadata:{},user_metadata:{role:'owner'}});
 }
 const table=url.pathname.split('/').pop();
 if(table==='members')return Response.json(headers.get('accept')?.includes('object')?member:[member]);
 if(table==='workspaces')return Response.json({data:structuredClone(state),revision});
 if(table==='save_workspace'){
  const p=JSON.parse(String(init?.body));if(p.p_revision!==revision)return Response.json(false);
  state=structuredClone(p.p_data);revision++;writes++;return Response.json(true);
 }
 if(['audit','deliveries'].includes(table||''))return Response.json([]);
 throw Error('Unexpected mocked endpoint '+method+' '+url.pathname);
};
const {GET,POST}=await import('../supabase/functions/kros-operations/ops-route.ts');
const {GET:photoGet,POST:photoPost}=await import('../supabase/functions/kros-operations/photos-route.ts');
const request=(action:string,payload:unknown={},token='valid-test-session',rev=revision)=>new Request('https://backend.test/ops?space=demo',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},body:JSON.stringify({action,payload,revision:rev})});
const reset=()=>{state=seedState();revision=0;writes=0;member.role='owner';member.worker_id=null;member.active=true};
test('public demo returns fixtures; spoofed Sites header never authorizes live access',async()=>{reset();const demo=await GET(new Request('https://backend.test/ops?space=demo'));assert.equal(demo.status,200);assert.equal((await demo.json()).publicDemo,true);const live=await GET(new Request('https://backend.test/ops?space=live',{headers:{'oai-authenticated-user-email':member.email}}));assert.equal(live.status,401);assert.equal(writes,0)});
test('invalid session cannot mutate data or read/upload photos',async()=>{reset();assert.equal((await POST(request('start',{id:'s1'},'forged'))).status,401);assert.equal((await photoGet(new Request('https://backend.test/photos?key=live/s1/x'))).status,401);assert.equal((await photoPost(new Request('https://backend.test/photos?space=live&id=s1',{method:'POST'}))).status,401);assert.equal(writes,0)});
test('authenticated owner can create a client and receives a persisted revision',async()=>{reset();const r=await POST(request('client',{name:'API test client',email:'test@example.com',phone:'',address:'Test address',zone:'Test',kind:'Residencial',language:'es',notes:'',pets:false,smsConsent:false}));assert.equal(r.status,200,JSON.stringify(await r.clone().json()));assert.equal(revision,1);assert.equal(state.clients.at(-1)?.name,'API test client');assert.equal(writes,1)});
test('stale revisions return conflict without overwriting current state',async()=>{reset();revision=3;const r=await POST(request('prepareOverdue',{},'valid-test-session',2));assert.equal(r.status,409);assert.equal(writes,0)});
test('cleaner cannot perform owner actions and receives filtered data',async()=>{reset();member.role='cleaner';member.worker_id='w1';const r=await POST(request('settings',{}));assert.equal(r.status,403);const view=await GET(new Request('https://backend.test/ops?space=demo',{headers:{Authorization:'Bearer valid-test-session'}}));const data=await view.json();assert.ok(data.state.services.every((s:any)=>s.workerIds.includes('w1')&&s.price===0));assert.ok(data.state.clients.every((c:any)=>c.email===''&&c.phone===''));assert.deepEqual(data.members,[]);assert.deepEqual(data.state.quotes,[])});
test('client receives own visits and cannot read internal photos',async()=>{reset();member.role='client';member.worker_id='c1';const view=await GET(new Request('https://backend.test/ops?space=demo',{headers:{Authorization:'Bearer valid-test-session'}}));const data=await view.json();assert.ok(data.state.services.every((s:any)=>s.clientId==='c1'&&s.photos.length===0&&s.incidents.length===0));assert.equal((await photoGet(new Request('https://backend.test/photos?key=demo/s1/x',{headers:{Authorization:'Bearer valid-test-session'}}))).status,403)});
test('finishing an unstarted service is rejected',async()=>{reset();const t=state.services.find(t=>t.status==='Programado')!;const r=await POST(request('finish',{id:t.id}));assert.equal(r.status,400);assert.equal(writes,0)});
test('frontend and Edge domain snapshots stay in sync',()=>{for(const name of ['domain','catalog','property-details']){const expected=readFileSync('lib/'+name+'.ts','utf8').replace(/from '(\.\/[^']+)'/g,(_,p)=>`from '${p.endsWith('.ts')?p:p+'.ts'}'`);assert.equal(readFileSync('supabase/functions/kros-operations/'+name+'.ts','utf8'),expected)}});
test('disabled accounts cannot read private operations, mutate tasks or read photos',async()=>{reset();member.active=false;const req=new Request('https://backend.test/ops?space=live',{headers:{Authorization:'Bearer valid-test-session'}});assert.equal((await GET(req)).status,403);assert.equal((await POST(request('prepareOverdue'))).status,403);assert.equal((await photoGet(new Request('https://backend.test/photos?key=live/x/y',{headers:{Authorization:'Bearer valid-test-session'}}))).status,403);assert.equal(writes,0)});
test('worker without assignment cannot access operational records',async()=>{reset();member.role='cleaner';member.worker_id=null;assert.equal((await GET(new Request('https://backend.test/ops?space=live',{headers:{Authorization:'Bearer valid-test-session'}}))).status,403)});
test('worker cannot change another workers service',async()=>{reset();member.role='cleaner';member.worker_id='w1';const other=state.services.find(t=>!t.workerIds.includes('w1'))!;assert.equal((await POST(request('issue',{id:other.id,note:'Unauthorized'}))).status,403);assert.equal(writes,0)});
test('only admin can list accounts or issue an activation link',async()=>{reset();member.role='cleaner';member.worker_id='w1';const accounts=await import('../supabase/functions/kros-operations/accounts-route.ts');assert.equal((await accounts.GET(new Request('https://backend.test/accounts',{headers:{Authorization:'Bearer valid-test-session'}}))).status,403);assert.equal((await accounts.POST(new Request('https://backend.test/accounts',{method:'POST',headers:{Authorization:'Bearer valid-test-session'},body:JSON.stringify({action:'activation',email:'someone@example.com'})}))).status,403);assert.equal(writes,0)});
test('self-service session endpoint returns server-assigned role and rejects untrusted metadata',async()=>{reset();member.role='cleaner';member.worker_id='w1';const accounts=await import('../supabase/functions/kros-operations/accounts-route.ts');const r=await accounts.GET(new Request('https://backend.test/accounts?self=1',{headers:{Authorization:'Bearer valid-test-session'}}));assert.equal((await r.json()).user.role,'cleaner')});
test('admin cannot use deprecated permission path',async()=>{reset();assert.equal((await POST(request('member',{email:'x@example.com',role:'owner'}))).status,400);assert.equal(writes,0)});

const catalogDraft={name:'Oficinas',nameEn:'Office cleaning',source:'',notes:[],rate:250,requiresPhoto:true,groups:[{name:'Escritorios',nameEn:'Desks',items:[{es:'Desinfectar superficies',en:'Disinfect surfaces'},{es:'Vaciar papeleras',en:'Empty bins'}]}]};
test('administrator creates a persisted catalog type usable for visits and quotes, with frozen checklists',async()=>{
 reset();const accountsBefore=state.services.map(t=>({id:t.id,scope:t.scope,checklist:t.checklist}));
 let r=await POST(request('catalogSave',catalogDraft));assert.equal(r.status,200,JSON.stringify(await r.clone().json()));const id=(await r.json()).result;
 assert.equal(state.catalog?.[id].name,'Oficinas');assert.equal(state.settings.rates[id],250);assert.equal(state.settings.approvedRates,false);
 assert.deepEqual(state.services.find(t=>t.id==='s5')!.scope,accountsBefore.find(t=>t.id==='s5')!.scope);
 const visit={clientId:'c1',workerIds:[],type:id,date:'2027-01-25',time:'09:00',duration:2,price:250,recurrence:'Única',notes:''};
 r=await POST(request('service',visit));assert.equal(r.status,200,JSON.stringify(await r.clone().json()));const visitId=(await r.json()).result;
 const originalScope=['Escritorios · Desinfectar superficies','Escritorios · Vaciar papeleras'];
 assert.deepEqual(state.services.find(t=>t.id===visitId)!.scope,originalScope);
 r=await POST(request('quote',{clientId:'c1',type:id,sqft:2000,beds:3,baths:2,pets:false,dirty:false,first:false,recurrence:'Única',extra:0}));assert.equal(r.status,200);const quoteId=(await r.json()).result;
 assert.equal(state.quotes.find(q=>q.id===quoteId)!.total,250);
 r=await POST(request('catalogSave',{...catalogDraft,id,name:'Oficinas premium',rate:300,requiresPhoto:false,groups:[{name:'Área común',nameEn:'',items:[{es:'Limpiar piso',en:''}]}]}));assert.equal(r.status,200);
 assert.deepEqual(state.services.find(t=>t.id===visitId)!.scope,originalScope);assert.equal(state.services.find(t=>t.id===visitId)!.requiresPhoto,true);
 assert.deepEqual(state.quotes.find(q=>q.id===quoteId)!.scope,originalScope);
 r=await POST(request('service',{...visit,date:'2027-01-26'}));assert.equal(r.status,200);const newVisit=(await r.json()).result;
 assert.deepEqual(state.services.find(t=>t.id===newVisit)!.scope,['Área común · Limpiar piso']);
 await POST(request('acceptQuote',{id:quoteId}));r=await POST(request('bookQuote',{id:quoteId,workerIds:[],date:'2027-01-27',time:'10:00'}));assert.equal(r.status,200);
 assert.deepEqual(state.services.at(-1)!.scope,originalScope);assert.equal(state.services.at(-1)!.requiresPhoto,true);
 const saved=state.services.find(t=>t.id===visitId)!;saved.status='En curso';saved.checklist=[...originalScope];
 r=await POST(request('finish',{id:visitId}));assert.equal(r.status,400);assert.match((await r.json()).error,/foto de cierre/);
});
test('catalog rejects empty, duplicate and unknown definitions without persisting a mutation',async()=>{
 reset();for(const payload of [{...catalogDraft,groups:[]},{...catalogDraft,groups:[{...catalogDraft.groups[0],items:[]}]},{...catalogDraft,name:'Regular'},{...catalogDraft,id:'unknown'},{...catalogDraft,groups:[{...catalogDraft.groups[0],items:[catalogDraft.groups[0].items[0],catalogDraft.groups[0].items[0]]}]}]){
  assert.equal((await POST(request('catalogSave',payload))).status,400);assert.equal(writes,0);
 }
 const forged={clientId:'c1',workerIds:[],type:'unknown',date:'2027-01-25',time:'09:00',duration:2,price:100,recurrence:'Única',notes:''};assert.equal((await POST(request('service',forged))).status,400);assert.equal(writes,0);
});
test('catalog updates preserve existing and legacy scopes and require administrator role',async()=>{
 reset();const {serviceChecks}=await import('../lib/domain.ts');const before=state.services.map(t=>({id:t.id,scope:serviceChecks(t,state)}));
 const r=await POST(request('catalogSave',{...catalogDraft,id:'Regular',name:'Regular actualizado'}));assert.equal(r.status,200);
 for(const t of state.services)assert.deepEqual(t.scope,before.find(x=>x.id===t.id)!.scope);
 for(const role of ['cleaner','supervisor','client']){reset();member.role=role;member.worker_id=role==='client'?'c1':'w1';assert.equal((await POST(request('catalogSave',catalogDraft))).status,403);assert.equal(writes,0);}
});

test('quote stores optional property address and copied facts, and booking keeps the property address',async()=>{
 reset();const payload={clientId:'c1',address:'123 Example Rd, Atlanta GA 30345',type:'Regular',sqft:2076,beds:4,baths:3,pets:false,dirty:false,first:false,recurrence:'Única',extra:0,property:{method:'pasted',capturedAt:'2026-12-17T06:00:00Z',fields:{sqft:2076,beds:4,baths:3},sourceUrl:'https://www.zillow.com/homedetails/test/123_zpid/'}};
 let r=await POST(request('quote',payload));assert.equal(r.status,200,JSON.stringify(await r.clone().json()));const id=(await r.json()).result;
 assert.equal(state.quotes.at(-1)?.address,payload.address);assert.equal(state.quotes.at(-1)?.property?.fields.sqft,2076);
 await POST(request('acceptQuote',{id}));r=await POST(request('bookQuote',{id,workerIds:[],date:'2027-01-25',time:'10:00'}));assert.equal(r.status,200);assert.equal(state.services.at(-1)?.address,payload.address);assert.notEqual(state.clients[0].address,payload.address);assert.ok(state.messages.some(m=>m.body.includes(payload.address)));
 const {property,address,...manual}=payload;r=await POST(request('quote',manual));assert.equal(r.status,200);assert.equal(state.quotes.at(-1)?.property,undefined);
 const before=writes;r=await POST(request('quote',{...payload,property:{...property,sourceUrl:'https://evil.example/test'}}));assert.equal(r.status,400);assert.equal(writes,before);
});

test('removing a scheduled visit preserves history, cancels its queued messages and enforces owner permissions',async()=>{
 reset();const target=state.services.find(t=>t.status==='Programado')!;const other=structuredClone(state.services.filter(t=>t.id!==target.id));
 const r=await POST(request('cancel',{id:target.id}));assert.equal(r.status,200);assert.equal(state.services.find(t=>t.id===target.id)!.status,'Cancelado');assert.deepEqual(state.services.filter(t=>t.id!==target.id),other);assert.ok(!state.messages.some(m=>m.serviceId===target.id&&m.status==='Pendiente'));
 for(const status of ['En curso','Completado'] as const){reset();state.services[0].status=status;assert.equal((await POST(request('cancel',{id:state.services[0].id}))).status,400);assert.equal(writes,0);}
 for(const role of ['cleaner','supervisor']){reset();member.role=role;member.worker_id='w1';assert.equal((await POST(request('cancel',{id:state.services[0].id}))).status,403);assert.equal(writes,0);}
});
test.after(()=>{globalThis.fetch=nativeFetch});
