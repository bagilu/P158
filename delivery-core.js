(function(root){'use strict';
const G=420,ORIGIN={x:140,y:350};
// The rotating 38px parcel has a visual half-extent of about 27px.
// Require 8px overlap with the rim rather than testing only its centre.
const PARCEL_RADIUS=27,MIN_OVERLAP=8,RIM_TOP=-10,RIM_BOTTOM=10;
const rounds=[{wind:0,amplitude:0,period:6,requests:['water','notebook','kit']},{wind:-24,amplitude:35,period:7,requests:['kit','water','notebook']},{wind:28,amplitude:55,period:6,requests:['notebook','kit','water']}];
function position(angle,power,wind,t){const a=angle*Math.PI/180,v=220+power*5.3;return{x:ORIGIN.x+v*Math.cos(a)*t+wind*t*t/2,y:ORIGIN.y-v*Math.sin(a)*t+G*t*t/2,vy:-v*Math.sin(a)+G*t}}
const target=(round,time)=>({x:780+round.amplitude*Math.sin(time*Math.PI*2/round.period),y:340,half:53});
function catchContact(a,b,round,worldTime,dt){const rim=target(round,worldTime),dy=b.y-a.y;if(dy<=0||b.vy<=0)return null;const lo=Math.max(0,(rim.y+RIM_TOP-PARCEL_RADIUS-a.y)/dy),hi=Math.min(1,(rim.y+RIM_BOTTOM+PARCEL_RADIUS-a.y)/dy);if(lo>hi)return null;
 const relative=f=>a.x+(b.x-a.x)*f-target(round,worldTime+dt*f).x,width=rim.half+PARCEL_RADIUS-MIN_OVERLAP,d0=relative(lo),d1=relative(hi);let f=lo;
 if(Math.abs(d0)>width){if(d0>width&&d1>width||d0<-width&&d1<-width)return null;const edge=d0>width?width:-width;let left=lo,right=hi;for(let i=0;i<24;i++){const mid=(left+right)/2,d=relative(mid);if(d0>width?d>edge:d<edge)left=mid;else right=mid}f=right;}
 const goal=target(round,worldTime+dt*f),x=a.x+(b.x-a.x)*f,y=a.y+dy*f;return{x,y,f,catchOffset:Math.max(-28,Math.min(28,x-goal.x))};}
function advance(shot,dt,round,worldTime){const a=position(shot.angle,shot.power,round.wind,shot.t),b=position(shot.angle,shot.power,round.wind,shot.t+dt),contact=catchContact(a,b,round,worldTime,dt);if(contact)return{...b,...contact,result:'caught',t:shot.t+dt*contact.f};const end=b.y>440||b.x>1040||b.x<-40||shot.t+dt>7;return{...b,t:shot.t+dt,result:end?'returned':'flying'}}
const api={G,ORIGIN,rounds,position,target,advance,catchContact,PARCEL_RADIUS,MIN_OVERLAP};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.P158DeliveryCore=api;
})(globalThis);
