(function(root){'use strict';
const G=420,ORIGIN={x:140,y:350};
const rounds=[{wind:0,amplitude:0,period:6,requests:['water','notebook','kit']},{wind:-24,amplitude:35,period:7,requests:['kit','water','notebook']},{wind:28,amplitude:55,period:6,requests:['notebook','kit','water']}];
function position(angle,power,wind,t){const a=angle*Math.PI/180,v=220+power*5.3;return{x:ORIGIN.x+v*Math.cos(a)*t+wind*t*t/2,y:ORIGIN.y-v*Math.sin(a)*t+G*t*t/2,vy:-v*Math.sin(a)+G*t}}
const target=(round,time)=>({x:780+round.amplitude*Math.sin(time*Math.PI*2/round.period),y:340,half:53});
function advance(shot,dt,round,worldTime){const a=position(shot.angle,shot.power,round.wind,shot.t),b=position(shot.angle,shot.power,round.wind,shot.t+dt);if(a.y<=340&&b.y>=340&&b.vy>0){const f=(340-a.y)/(b.y-a.y),at=worldTime+f*dt,goal=target(round,at),x=a.x+(b.x-a.x)*f;if(Math.abs(x-goal.x)<=goal.half)return{...b,result:'caught',t:shot.t+dt*f,x,y:340}}const end=b.y>440||b.x>1040||b.x<-40||shot.t+dt>7;return{...b,t:shot.t+dt,result:end?'returned':'flying'}}
const api={G,ORIGIN,rounds,position,target,advance};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.P158DeliveryCore=api;
})(globalThis);
