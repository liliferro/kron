import {readFileSync,writeFileSync} from 'node:fs';
for(const name of ['domain','catalog','property-details']){let s=readFileSync('lib/'+name+'.ts','utf8').replace(/from '(\.\/[^']+)'/g,(_,p)=>`from '${p.endsWith('.ts')?p:p+'.ts'}'`);writeFileSync('supabase/functions/kros-operations/'+name+'.ts',s);}
