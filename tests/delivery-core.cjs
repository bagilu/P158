const assert=require('node:assert/strict'),C=require('../delivery-core.js');
function simulate(angle,power,round,world=0,dt=1/120){let shot={angle,power,t:0};for(let i=0;i<2000;i++){const out=C.advance(shot,dt,round,world);shot={...shot,...out};world+=dt;if(out.result!=='flying')return out}throw Error('Unbounded flight')}
assert.equal(simulate(48,58,C.rounds[0]).result,'caught','initial settings must provide a learnable successful first delivery');assert.equal(simulate(25,20,C.rounds[0]).result,'returned');
for(const dt of [1/30,1/60,1/120])assert.equal(simulate(48,58,C.rounds[0],0,dt).result,'caught','collision must not depend on frame size');
for(const r of C.rounds)for(const phase of [0,1,2,3,5,8]){let hit=false;for(let angle=30;angle<=70&&!hit;angle+=2)for(let power=25;power<=95;power++){if(simulate(angle,power,r,phase).result==='caught'){hit=true;break}}assert(hit,'each round and target phase must have an attainable delivery')}
const p=C.position(48,58,0,1),q=C.position(48,58,28,1),r=C.position(48,58,-24,1);assert(q.x>p.x&&p.x>r.x);assert.equal(p.y,q.y);assert(C.position(60,60,0,1).y<C.ORIGIN.y);console.log('PASS: default first hit, safe returns, swept collisions, wind direction and reachable targets at 18 round/phase combinations');

// A parcel may overlap the visible rim even when its centre is outside it.
const basket=C.target(C.rounds[0],0);
assert(C.catchContact({x:basket.x+65,y:300,vy:200},{x:basket.x+65,y:380,vy:300},C.rounds[0],0,.1),'grazing visible parcel overlap should be accepted');
assert.equal(C.catchContact({x:basket.x+84,y:300,vy:200},{x:basket.x+84,y:380,vy:300},C.rounds[0],0,.1),null,'a genuine clear miss must stay a miss');
assert.equal(C.catchContact({x:basket.x,y:380,vy:-300},{x:basket.x,y:300,vy:-200},C.rounds[0],0,.1),null,'upward pass is not a catch');
assert(C.catchContact({x:basket.x-150,y:300,vy:100},{x:basket.x+150,y:380,vy:300},C.rounds[0],0,.1),'fast crossing must not tunnel through the rim');
assert(C.catchContact({x:basket.x,y:360,vy:200},{x:basket.x,y:375,vy:300},C.rounds[0],0,.1),'parcel visibly intersecting lower rim band counts');
console.log('PASS: parcel-size edge overlap, clear misses, ascending rejection, fast rim crossing and lower-rim contact');
