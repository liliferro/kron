export type PropertyDetails={sqft?:number;beds?:number;baths?:number};
export type PropertyImport={method:'pasted';sourceUrl?:string;capturedAt:string;fields:PropertyDetails;edited?:boolean};
export function zillowSearchUrl(address:string){return 'https://www.zillow.com/homes/'+encodeURIComponent(address.trim())+'_rb/';}
export function safeZillowUrl(value:string){try{const u=new URL(value);return u.protocol==='https:'&&(u.hostname==='zillow.com'||u.hostname==='www.zillow.com')&&!u.username&&!u.password?u.href:undefined;}catch{return undefined;}}
// Parse only explicitly labelled building measurements; never estimate missing values.
export function parsePropertyDetails(text:string):PropertyDetails{
 if(text.length>30000)throw Error('Pega solo el resumen de la propiedad (máximo 30,000 caracteres).');
 const input=text.replace(/\u00a0/g,' '),out:PropertyDetails={};
 const read=(pattern:RegExp,key:keyof PropertyDetails,min:number,max:number)=>{
  const values=new Set<number>();
  for(const m of input.matchAll(pattern)){
   const before=input.slice(Math.max(0,m.index!-45),m.index!)||'';
   const after=input.slice(m.index!+m[0].length,m.index!+m[0].length+25);
   if(key==='sqft'&&(/(?:\$\s*|\/\s*|per\s+|por\s+|lot\s*(?:size)?\s*:?\s*|terreno\s*:?\s*)$/i.test(before)||/^\s*(?:lot\b|de terreno\b|lot size\b)/i.test(after)))continue;
   if(m[1].includes(',')&&!/^\d{1,3}(,\d{3})+(\.\d+)?$/.test(m[1]))continue;
   const value=Number(m[1].replaceAll(',',''));
   if(Number.isFinite(value)&&value>=min&&value<=max&&(key!=='beds'||Number.isInteger(value)))values.add(value);
  }
  // Conflicting values often mean several listings were copied; do not choose one.
  if(values.size===1)out[key]=[...values][0];
 };
 read(/(?<![\d.,])([\d,]+(?:\.\d+)?)\s*(?:sq\.?\s*ft\.?|sqft|square feet|ft²|pies cuadrados)(?![a-z])/gi,'sqft',100,100000);
 read(/(?<![\d.,])([\d,]+(?:\.\d+)?)\s*(?:beds?|bds?|bedrooms?|habitaciones|recámaras)\b/gi,'beds',0,100);
 read(/(?<![\d.,])([\d,]+(?:\.\d+)?)\s*(?:baths?|ba|bathrooms?|baños)\b/gi,'baths',0,100);
 return out;
}
