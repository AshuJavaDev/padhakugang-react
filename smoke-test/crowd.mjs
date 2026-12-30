// Crowd test: many pretend students chatting in rooms at once. Local backend only.
//   node smoke-test/crowd.mjs 200 4 20 8     = 200 students, 4 rooms, 20 seconds, each writes about every 8 seconds
// Prints how many messages arrived and how long they took.
import SockJS from "sockjs-client";
import { Client } from "@stomp/stompjs";
const [N=200,R=4,SEC=20,GAP=8]=process.argv.slice(2).map(Number);
const ALL=["ssc","upsc-pcs","banking","railway-rrb","state-govt"];
const rooms=ALL.slice(0,R); const lat=[]; let joined=0,sent=0,got=0,closed=0,errs=0,expect=0;
const inRoom={}; const wait=ms=>new Promise(r=>setTimeout(r,ms)); let live=false;
const cs=[];
for(let i=0;i<N;i++){ const room=rooms[i%R], name=`Crowd${i}`;
  const c=new Client({webSocketFactory:()=>new SockJS("http://localhost:8080/ws",null,{transports:["websocket"]}),reconnectDelay:0,heartbeatIncoming:25000,heartbeatOutgoing:25000});
  c.room=room;c.name=name;
  c.onConnect=()=>{ c.subscribe(`/topic/room/${room}`,m=>{const b=JSON.parse(m.body); if(b.type==="CHAT"&&b.content?.startsWith("t:")){got++;lat.push(Date.now()-Number(b.content.slice(2)));} if(b.type==="JOIN"&&b.studentName===name&&!c.in){c.in=true;joined++;inRoom[room]=(inRoom[room]||0)+1;}});
    c.publish({destination:`/app/chat/${room}`,body:JSON.stringify({type:"JOIN",studentName:name,roomId:room,content:"",stage:"graduate",deviceCode:`crowd-device-${i}`,deviceId:`crowd-device-${i}`})}); };
  c.onWebSocketClose=()=>{ if(!c.done) closed++; }; c.onStompError=()=>errs++; c.onWebSocketError=()=>errs++; c.activate(); cs.push(c); if(i%20===19) await wait(50); }
for(let k=0;k<100&&joined<N;k++) await wait(200);
console.log(`joined ${joined}/${N}`,inRoom);
const end=Date.now()+SEC*1000;
await Promise.all(cs.filter(c=>c.in).map(async c=>{ await wait(Math.random()*GAP*1000); while(Date.now()<end){ if(c.connected){ c.publish({destination:`/app/chat/${c.room}`,body:JSON.stringify({type:"CHAT",studentName:c.name,roomId:c.room,content:"t:"+Date.now()})}); sent++; expect+=inRoom[c.room]; } await wait(GAP*1000*(.7+Math.random()*.6)); } }));
await wait(5000); lat.sort((a,b)=>a-b); const p=q=>lat[Math.floor(lat.length*q)]??"-";
console.log(`sent ${sent}, delivered ${got}/${expect} (${(100*got/expect).toFixed(2)}%), delay ms: usual ${p(.5)}, slowest 5% ${p(.95)}, worst ${p(.999)}; dropped connections ${closed}, errors ${errs}`);
cs.forEach(c=>{c.done=true;c.deactivate()}); await wait(1500); process.exit(0);
