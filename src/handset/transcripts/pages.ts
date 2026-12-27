import type { Bindings } from '../../auth.server'
import type { Session } from '../../modules/operator-auth/index.mjs'
import { escape as e, hidden, Fault, type ObjectValue } from '../core'
import { transcriptDoor } from './doors'
import { anchor, base, detailPage, searchPage, searchParams } from './console'
import type { Detail, Match } from './evidence'

export async function transcriptPage(request:Request,env:Bindings,actor:Session,value?:ObjectValue):Promise<Response>{
 const url=new URL(request.url),suffix=url.pathname.slice(base.length)
 for(const [key,val] of [...url.searchParams])if(!val)url.searchParams.delete(key)
 const api=new URL('/api/handset/transcripts'+suffix+url.search,url)
 if(!suffix){
  try{api.search=searchParams(url.searchParams).toString()}
  catch(error){
   if(error instanceof Fault && error.code==='invalid_search_date')return searchPage(url,[],true)
   throw error
  }
 }else{
  // Search and comparison context are only for navigation in the console.
  for(const key of ['q','day','from','to','numberId','ownerId','recordingId','review','passage','reviewAt'])api.searchParams.delete(key)
 }
 if(request.method==='POST'){
  if(!/^\/[0-9a-f-]{36}\/corrections$/.test(suffix)||!value)throw new Fault('not_found',404)
  const response=await transcriptDoor(new Request(api,{method:'POST'}),env,actor,{...value,revision:Number(value.revision)})
  if(!response?.ok)throw new Fault('correction_unavailable',409)
  const location=base+suffix.replace('/corrections','')+url.search+anchor(String(value.segmentId))
  return new Response(null,{status:303,headers:{location,'cache-control':'no-store'}})
 }
 if(request.method!=='GET')throw new Fault('method_not_allowed',405)
 const response=await transcriptDoor(new Request(api),env,actor)
 if(!response)throw new Fault('not_found',404)
 if(!suffix){
  const result=await response.json() as {matches:Match[]}
  return searchPage(url,result.matches)
 }
 const item=await response.json() as Detail
 return detailPage(url,item,s=>actor.operator.role==='owner'?`<form method="post" action="${base}/${e(item.id)}/corrections${e(url.search)}">${hidden('segmentId',s.id)}${hidden('revision',item.revision)}<label>Correct ${e(s.language)} text<textarea name="text" required rows="3">${e(s.text)}</textarea></label><button>Save ${e(s.language)} correction</button></form>`:'')
}
