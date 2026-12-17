'use client';
import {useState} from 'react';
const CUSTOM='__custom_vehicle__';
export function WorkerVehicleField({value,vehicles}:{value?:string;vehicles:string[]}){
 const [selection,setSelection]=useState(value??'Van 01');
 const options=Array.from(new Set(['Auto propio / Independiente','Van 01','Van 02',...vehicles,value||''])).filter(v=>v&&v!==CUSTOM);
 return <><label className="field"><span>Vehículo / equipo</span><select name={selection===CUSTOM?undefined:'vehicle'} value={selection} onChange={e=>setSelection(e.target.value)}><option value="">Sin asignar</option>{options.map(v=><option key={v} value={v}>{v}</option>)}<option value={CUSTOM}>Otro vehículo / equipo</option></select></label>{selection===CUSTOM&&<label className="field"><span>Nombre del vehículo / equipo</span><input name="vehicle" required maxLength={200} placeholder="Ej. Van 03 o Equipo Nashville"/></label>}</>;
}
