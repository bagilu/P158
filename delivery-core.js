(function(root){'use strict';
const G=420,ORIGIN={x:140,y:350},PARCEL_HALF=19,FIT_ALLOWANCE=2;
const rounds=[
 {legs:[{baseX:590,wind:0,amplitude:0,period:6,half:52},{baseX:850,wind:0,amplitude:0,period:6,half:52},{baseX:665,wind:0,amplitude:0,period:6,half:51}]},
 {legs:[{baseX:730,wind:-48,amplitude:28,period:6,half:49},{baseX:865,wind:42,amplitude:28,period:5.6,half:49},{baseX:625,wind:-65,amplitude:26,period:5.8,half:49}],gate:{x:440,y:285,half:60,type:'low'}},
 {legs:[{baseX:855,wind:65,amplitude:42,period:4.9,half:46},{baseX:655,wind:-82,amplitude:38,period:4.7,half:46},{baseX:805,wind:46,amplitude:45,period:4.5,half:45}],gate:{x:440,y:140,half:55,type:'high'}}
];
const setup=(round,leg)=>({...rounds[round],...rounds[round].legs[Math.min(leg,2)],round,leg});
function position(angle,power,wind,t){const a=angle*Math.PI/180,v=220+power*5.3;return{x:ORIGIN.x+v*Math.cos(a)*t+wind*t*t/2,y:ORIGIN.y-v*Math.sin(a)*t+G*t*t/2,vy:-v*Math.sin(a)+G*t}}
const target=(config,time)=>({x:config.baseX+config.amplitude*Math.sin(time*Math.PI*2/config.period),y:340,half:config.half});
const parcelRotation=t=>Math.min(40,t*15),parcelExtent=t=>{const a=parcelRotation(t)*Math.PI/180;return PARCEL_HALF*(Math.abs(Math.cos(a))+Math.abs(Math.sin(a)))};
function catchContact(a,b,config,worldTime,dt,shotTime=0){if(b.y<=a.y||a.y>340||b.y<340||b.vy<=0)return null;const f=(340-a.y)/(b.y-a.y),goal=target(config,worldTime+dt*f),x=a.x+(b.x-a.x)*f,offset=x-goal.x,extent=parcelExtent(shotTime+dt*f);if(Math.abs(offset)+extent<=goal.half+FIT_ALLOWANCE)return{x,y:340,f,catchOffset:offset};return null}
function advance(shot,dt,config,worldTime){const a=position(shot.angle,shot.power,config.wind,shot.t),b=position(shot.angle,shot.power,config.wind,shot.t+dt),gate=config.gate;
 if(gate&&a.x<gate.x&&b.x>=gate.x){const f=(gate.x-a.x)/(b.x-a.x),y=a.y+(b.y-a.y)*f;if(Math.abs(y-gate.y)+parcelExtent(shot.t+dt*f)>gate.half)return{...b,x:gate.x,y,t:shot.t+dt*f,result:'returned',reason:y<gate.y?'gate-high':'gate-low'}}
 const contact=catchContact(a,b,config,worldTime,dt,shot.t);if(contact)return{...b,...contact,result:'caught',t:shot.t+dt*contact.f};
 if(a.y<=340&&b.y>=340&&b.vy>0){const f=(340-a.y)/(b.y-a.y),goal=target(config,worldTime+dt*f),x=a.x+(b.x-a.x)*f;if(Math.abs(x-goal.x)<=goal.half+parcelExtent(shot.t+dt*f))return{...b,x,y:340,t:shot.t+dt*f,result:'returned',reason:'rim'}}
 const end=b.y>440||b.x>1040||b.x<-40||shot.t+dt>7;return{...b,t:shot.t+dt,result:end?'returned':'flying',reason:end?'miss':undefined}}
const MAX_SUPPLIES=10,GOAL=3;
const newSession=()=>({attempts:0,delivered:0,pending:false,status:'playing',history:[]});
function beginDelivery(s){if(s.status!=='playing'||s.pending||s.attempts>=MAX_SUPPLIES)return s;return{...s,attempts:s.attempts+1,pending:true}}
function finishDelivery(s,caught){if(!s.pending)return s;const delivered=s.delivered+(caught?1:0);return{...s,delivered,pending:false,status:delivered>=GOAL?'won':s.attempts>=MAX_SUPPLIES?'lost':'playing',history:[...s.history,caught?'caught':'broken']}}
const SCORE_RULES={perDelivery:3000,completion:6000,maxSpeed:1500,breakStep:40};
function score(s,elapsedMs){const delivered=Math.max(0,Math.min(GOAL,s.delivered)),broken=s.history.filter(v=>v==='broken').length,elapsed=Math.max(0,Number.isFinite(elapsedMs)?elapsedMs:0),deliveryPoints=delivered*SCORE_RULES.perDelivery,completionBonus=delivered>=GOAL?SCORE_RULES.completion:0,speedBonus=Math.floor(SCORE_RULES.maxSpeed*(delivered/GOAL)/(1+elapsed/90000)),damagePenalty=SCORE_RULES.breakStep*broken*(broken+1)/2;return{deliveryPoints,completionBonus,speedBonus,damagePenalty,broken,elapsedMs:elapsed,total:Math.max(0,deliveryPoints+completionBonus+speedBonus-damagePenalty)}}
class ActiveClock{constructor(now=()=>performance.now()){this.now=now;this.spent=0;this.since=null}reset(){this.spent=0;this.since=null}start(){if(this.since===null)this.since=this.now()}pause(){if(this.since!==null){this.spent+=Math.max(0,this.now()-this.since);this.since=null}}elapsed(){return this.spent+(this.since===null?0:Math.max(0,this.now()-this.since))}}
const api={G,ORIGIN,rounds,setup,position,target,advance,catchContact,parcelExtent,parcelRotation,PARCEL_HALF,FIT_ALLOWANCE,MAX_SUPPLIES,GOAL,newSession,beginDelivery,finishDelivery,SCORE_RULES,score,ActiveClock};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.P158DeliveryCore=api;
})(globalThis);
