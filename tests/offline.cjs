'use strict';

const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const origin='https://example.test';
const scope=origin+'/lingoquest/';
const memory=new Map();
const handler={};
let online=true, claimed=false, skipWaiting=false;
function cache(name) {
  if(!memory.has(name)) memory.set(name,new Map());
  const store=memory.get(name);
  return {
    async addAll(assets) {
      for(const relative of assets){
        const target=new URL(relative,scope).href;
        store.set(target,{ok:true,body:fs.readFileSync(path.join(root,relative.split('?')[0]))});
      }
    },
    async match(request) { return store.get(typeof request==='string'?new URL(request,scope).href:request.url); }
  };
}
const context=vm.createContext({
  URL,Response,location:{origin},fetch:async request=>{if(!online) throw Error('offline');return {ok:true,network:request.url};},
  self:{registration:{scope},clients:{claim:async()=>{claimed=true;}},
    skipWaiting:async()=>{skipWaiting=true;},addEventListener:(type,listener)=>{handler[type]=listener;}},
  caches:{open:async name=>cache(name),keys:async()=>[...memory.keys()],delete:async name=>memory.delete(name)}
});
vm.runInContext(fs.readFileSync(path.join(root,'sw.js'),'utf8'),context);
async function event(type,request) {
  let result;
  handler[type]({request,waitUntil:p=>{result=p;},respondWith:p=>{result=p;}});
  return result;
}
(async()=>{
  await event('install');
  assert(skipWaiting);
  assert.equal([...memory.values()][0].size,71);
  console.log('PASS Installerer alle 71 ressurser');
  cache('lingoquest-/lingoquest/@old');cache('unrelated-app');
  await event('activate');
  assert(claimed&&!memory.has('lingoquest-/lingoquest/@old')&&memory.has('unrelated-app'));
  console.log('PASS Oppdaterer appens hurtiglager');
  online=false;
  const start=await event('fetch',{url:scope,method:'GET',mode:'navigate'});
  assert(start.ok&&start.body.toString().includes('LingoQuest 8.1'));
  console.log('PASS Åpner startsiden uten nett');
  const data=await event('fetch',{url:scope+'curriculum.js?v=8.1.0',method:'GET',mode:'cors'});
  const img=await event('fetch',{url:scope+'grafikk/magic-9.webp',method:'GET',mode:'cors'});
  assert(data.ok&&img.ok&&img.body.length>1000);
  console.log('PASS Laster språkbank og kartbilde uten nett');
  assert.equal(await event('fetch',{url:origin+'/different/index.html',method:'GET',mode:'navigate'}),undefined);
  console.log('PASS Lar andre nettsider gå utenom');
  console.log('TOTAL 5');
})().catch(error=>{console.error(error);process.exitCode=1;});
