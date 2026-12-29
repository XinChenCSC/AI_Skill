const {spawn}=require('node:child_process')
const path=require('node:path')
const fs=require('node:fs')
const local=path.join(__dirname,'..','local.json')
const home=process.env.PROMPT_OPTIMIZER_MCP_DIR||(fs.existsSync(local)&&JSON.parse(fs.readFileSync(local,'utf8')).mcpDir)
if(!home||!path.isAbsolute(home))throw Error('Set PROMPT_OPTIMIZER_MCP_DIR to the absolute MCP installation directory')
const bin=path.resolve(home,'node_modules/@prompt-optimizer/mcp-server/bin/prompt-optimizer-product-mcp.cjs')
const mode=process.argv[2]||'user'
if(!['user','system','check'].includes(mode))throw Error('Expected check, user or system')
const targetPrompt=mode==='check'?'':fs.readFileSync(0,'utf8').replace(/^\uFEFF/,'').trim()
if(!targetPrompt&&mode!=='check')throw Error('Expected prompt on UTF-8 stdin')
const p=spawn(process.execPath,[bin],{stdio:['pipe','pipe','inherit'],windowsHide:true})
const pending=new Map()
let id=0
require('node:readline').createInterface({input:p.stdout}).on('line',s=>{
 let r;try{r=JSON.parse(s)}catch{return}
 if(pending.has(r.id)){pending.get(r.id)(r);pending.delete(r.id)}
})
function rpc(method,params){
 return new Promise(resolve=>{
  pending.set(++id,resolve)
  p.stdin.write(JSON.stringify({jsonrpc:'2.0',id,method,params})+'\n')
 })
}
async function main(){
 const init=await rpc('initialize',{protocolVersion:'2025-06-18',clientInfo:{name:'prompt-skill',version:'1.0'},capabilities:{}})
 if(init.error)throw Error(init.error.message)
 p.stdin.write('{"jsonrpc":"2.0","method":"notifications/initialized"}\n')
 await rpc('tools/list',{})
 const read=async(name,args)=>{
  const r=await rpc('tools/call',{name,arguments:args})
  if(r.error||r.result?.isError)throw Error(name+' failed, check the desktop workspace and model')
  return JSON.parse(r.result.content[0].text)
 }
 const c=await read('po_sources_open',{access:mode==='check'?'read':'write'})
 if(c.source?.kind!=='desktop')throw Error('Select a local desktop source')
 const connectionId=c.connectionId
 const models=await read('po_query',{connectionId,domain:'models',operation:'getAllModels',arguments:[]})
 const id=process.env.PROMPT_OPTIMIZER_MODEL_KEY||'local-ollama-qwen35'
 const model=models.result.find(m=>m.id===id&&m.providerId==='ollama'&&m.enabled)
 if(!model)throw Error('Enabled Ollama model not found')
 const local=await (await fetch('http://127.0.0.1:11434/api/tags',{redirect:'error',signal:AbortSignal.timeout(5000)})).json()
 if(!local.models.some(m=>m.name===model.modelId))throw Error('Model missing in local Ollama')
 if(mode==='check'){console.log('Desktop MCP + Ollama ready:',model.modelId);return}
 const run=await read('po_runs_start',{connectionId,requestKey:crypto.randomUUID(),expectedRevision:models.revision,input:{kind:'optimize',request:{targetPrompt,optimizationMode:mode,modelKey:id}}})
 const runId=run.runId||run.id
 if(!runId)throw Error('Unable to start optimization')
 for(;;){
  await new Promise(r=>setTimeout(r,1500))
  const r=await read('po_runs_get',{connectionId,runId})
  if(['running','pending','queued'].includes(r.status))continue
  if(!['succeeded','success','completed'].includes(r.status))throw Error('Optimization '+r.status+' '+(r.error?.code||''))
  const out=r.output||r.result
  const answer=typeof out==='string'?out:out?.optimizedPrompt||out?.text||out?.content||out?.optimizedText||r.partial
  if(typeof answer!=='string'||!answer.trim())throw Error('Check output fields: '+Object.keys(out||{}).join(','))
  console.log(answer.trim());return
 }
}
const timer=setTimeout(()=>{console.error('Optimization timeout');p.kill();process.exitCode=1},480000)
p.on('error',()=>{console.error('MCP startup failed');process.exitCode=1;clearTimeout(timer)})
p.on('exit',()=>{if(pending.size){console.error('MCP closed early');process.exitCode=1;clearTimeout(timer)}})
main().catch(e=>{console.error(e.message);process.exitCode=1}).finally(()=>{clearTimeout(timer);p.kill()})
