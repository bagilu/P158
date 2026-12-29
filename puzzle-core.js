/* Pure puzzle rules: equivalent image tiles may occupy each other's places. */
(function(root){'use strict';
const correct=(tiles,groups)=>tiles.reduce((n,t,i)=>n+(groups[t]===groups[i]?1:0),0);
function shuffled(groups,random=Math.random){const a=groups.map((_,i)=>i);for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}if(correct(a,groups)===a.length){const j=groups.findIndex(v=>v!==groups[0]);if(j<0)throw new Error('No distinguishable tiles');[a[0],a[j]]=[a[j],a[0]]}return a}
function exchange(tiles,a,b){if(!Number.isInteger(a)||!Number.isInteger(b)||a<0||b<0||a>=tiles.length||b>=tiles.length)return tiles;const out=[...tiles];[out[a],out[b]]=[out[b],out[a]];return out}
class Clock{constructor(now=()=>performance.now()){this.now=now;this.spent=0;this.since=null}reset(){this.spent=0;this.since=null}start(){if(this.since===null)this.since=this.now()}pause(){if(this.since!==null){this.spent+=Math.max(0,this.now()-this.since);this.since=null}}elapsed(){return this.spent+(this.since===null?0:Math.max(0,this.now()-this.since))}remaining(seconds){return Math.max(0,seconds*1000-this.elapsed())}}
const api={correct,shuffled,exchange,Clock};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.P158PuzzleCore=api;
})(globalThis);
