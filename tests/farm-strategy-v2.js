(function(root){
const dirs=[[0,-1],[1,0],[0,1],[-1,0]], key=(x,y)=>`${x},${y}`;
const types=[{id:'straight',e:'GRGR',g:[[1,3]]},{id:'bend',e:'RRGG',g:[[0,1]]},{id:'roadend',e:'RGGG',g:[[0]]},{id:'castle',e:'CGGG',g:[[0]]},{id:'castlewide',e:'CCGG',g:[[0,1]]},{id:'split',e:'CGCG',g:[[0],[2]]},{id:'meadow',e:'GGGG',g:[]},{id:'temple',e:'GGGG',g:[]},{id:'cross',e:'RRRR',g:[[0],[1],[2],[3]]},{id:'cityroad',e:'CGRG',g:[[0],[2]]},{id:'citycap',e:'CCCG',g:[[0,1,2]]},{id:'cityfull',e:'CCCC',g:[[0,1,2,3]]},{id:'junction',e:'RRRG',g:[[0],[1],[2]]}];
function tile(id,r=0){const t=types.find(t=>t.id===id);if(!t)throw Error('Unknown tile');r=((r%4)+4)%4;return {id,r,e:Array.from({length:4},(_,i)=>t.e[(i-r+4)%4]),g:t.g.map(g=>g.map(i=>(i+r)%4))};}
class Board{constructor(){this.m=new Map();this.m.set('0,0',tile('straight'));} legal(x,y,t){if(this.m.has(key(x,y)))return false;let adjacent=false;for(let i=0;i<4;i++){const [dx,dy]=dirs[i],n=this.m.get(key(x+dx,y+dy));if(n){adjacent=true;if(n.e[(i+2)%4]!==t.e[i])return false;}}return adjacent;} place(x,y,t){if(!this.legal(x,y,t))throw Error('Illegal placement');this.m.set(key(x,y),t);} options(id){const out=[],seen=new Set();for(const k of this.m.keys()){const [x,y]=k.split(',').map(Number);for(const [dx,dy] of dirs){const a=x+dx,b=y+dy,k2=key(a,b);if(seen.has(k2))continue;seen.add(k2);for(let r=0;r<4;r++)if(this.legal(a,b,tile(id,r)))out.push({x:a,y:b,r});}}return out;} region(x,y,g){const seen=new Set(),cells=new Set();let open=0,kind;const visit=(a,b,j)=>{const k=key(a,b),n=this.m.get(k),id=k+':'+j;if(seen.has(id))return;seen.add(id);cells.add(k);kind=n.e[n.g[j][0]];for(const i of n.g[j]){const [dx,dy]=dirs[i],p=this.m.get(key(a+dx,b+dy));if(!p){open++;continue;}const q=p.g.findIndex(s=>s.includes((i+2)%4));if(q<0)throw Error('Invalid region');visit(a+dx,b+dy,q);}};visit(x,y,g);return {kind,open,cells:[...cells],nodes:[...seen],score:open?0:cells.size*(kind==='C'?2:1)};} }
root.Kingdom={Board,tile,types};if(typeof module!=='undefined')module.exports=root.Kingdom;
})(globalThis);

const {Board,tile,types}=Kingdom;
const deckWeights={straight:10,bend:9,roadend:5,castle:9,castlewide:7,split:4,meadow:4,temple:6,cross:2,cityroad:7,citycap:4,cityfull:1,junction:3};function makeDeck(n){let total=Object.values(deckWeights).reduce((a,b)=>a+b,0),rows=Object.entries(deckWeights).map(([id,w])=>({id,n:Math.floor(n*w/total),rem:n*w/total%1}));let left=n-rows.reduce((a,b)=>a+b.n,0);rows.sort((a,b)=>b.rem-a.rem);for(let i=0;i<left;i++)rows[i].n++;return rows.flatMap(r=>Array(r.n).fill(r.id));}class Game{constructor(n=2,count=72,supply=7,rng=Math.random){this.b=new Board();this.players=Array.from({length:n},()=>({score:0,left:supply,breakdown:{road:0,city:0,farm:0,temple:0}}));this.supply=supply;this.turn=0;this.claims=new Map();this.done=false;this.discard=0;this.pending=null;this.deck=makeDeck(count-1);for(let i=this.deck.length-1;i>0;i--){let j=Math.floor(rng()*(i+1));[this.deck[i],this.deck[j]]=[this.deck[j],this.deck[i]]}this.next()}
next(){this.current=null;while(this.deck.length){let id=this.deck.pop();if(this.b.options(id).length){this.current=id;return}this.discard++}this.finish()}
place(x,y,r){if(this.done||this.pending)throw Error('turn');this.b.place(x,y,tile(this.current,r));this.pending={x,y};}
choices(){if(!this.pending||!this.players[this.turn].left)return [];let {x,y}=this.pending,t=this.b.m.get(`${x},${y}`);return t.g.map((_,i)=>i).filter(i=>!this.b.region(x,y,i).nodes.some(k=>this.claims.has(k)))}
settle(i=null){if(!this.pending)throw Error('no tile');let {x,y}=this.pending;if(i!==null){if(!this.choices().includes(i))throw Error('claim');this.claims.set(`${x},${y}:${i}`,this.turn);this.players[this.turn].left--}this.regions(false);this.pending=null;this.turn=(this.turn+1)%this.players.length;this.next()}
regions(final){let seen=new Set();for(const [k,t] of this.b.m){let [x,y]=k.split(',').map(Number);for(let i=0;i<t.g.length;i++){let z=this.b.region(x,y,i);if(z.nodes.some(n=>seen.has(n)))continue;z.nodes.forEach(n=>seen.add(n));if(z.open&&!final)continue;let counts=this.players.map(()=>0);for(let n of z.nodes)if(this.claims.has(n)){let a=this.claims.get(n);counts[a]++;this.players[a].left++;this.claims.delete(n)}let max=Math.max(...counts);if(max)counts.forEach((c,j)=>{if(c===max){let points=z.open?z.cells.length:z.score;this.players[j].score+=points;this.players[j].breakdown[z.kind==='C'?'city':'road']+=points}})}}}
finish(){this.regions(true);this.done=true} }
function packGame(g){return {...g,b:[...g.b.m],claims:[...g.claims],farmClaims:[...g.farmClaims],templeClaims:[...g.templeClaims]}}function unpackGame(o){if(!o||!Array.isArray(o.players)||o.players.length<2||o.players.length>5||!Array.isArray(o.b)||!Array.isArray(o.deck))throw Error('Invalid save');let g=Object.create(withFarms(Game).prototype);Object.assign(g,o);g.b=new Board();g.b.m=new Map(o.b);for(let k of ['claims','farmClaims','templeClaims'])g[k]=new Map(o[k]);return g}function chooseAI(game,level,rng=Math.random){
const opts=game.b.options(game.current), random=a=>a[Math.floor(rng()*a.length)];
if(level==='child')return {...random(opts),claimPolicy:'random'};
let best=null;
for(const o of opts){
 const k=`${o.x},${o.y}`,t=tile(game.current,o.r);game.b.m.set(k,t);
 try{
 let value=0,claim=null,cv=0,seen=new Set();
 for(let i=0;i<t.g.length;i++){
 const z=game.b.region(o.x,o.y,i);if(z.nodes.some(n=>seen.has(n)))continue;z.nodes.forEach(n=>seen.add(n));
 const counts=game.players.map(()=>0);for(const n of z.nodes)if(game.claims.has(n))counts[game.claims.get(n)]++;
 const max=Math.max(...counts),own=counts[game.turn],points=z.cells.length*(z.kind==='C'?2:1);
 if(max){let gain=(own===max?1:0)-(counts.some((c,j)=>j!==game.turn&&c===max)?1:0);value+=gain*points*(z.open?0.15:1);}
 else if(game.players[game.turn].left){let v=z.open?points/(1+z.open)*0.65:points; if(level==='normal'&&z.open)v-=game.players[game.turn].left<=2?1.5:0.25;if(v>cv){cv=v;claim=i;}}
 }
 value+=cv+rng()*(level==='easy'?1.5:0.12);
 if(!best||value>best.value)best={...o,claim,value};
 }finally{game.b.m.delete(k)}
}
return best;
}
function aiMove(game,level,rng=Math.random){let o=chooseAI(game,level,rng);game.place(o.x,o.y,o.r);let choices=game.choices(),i=o.claimPolicy==='random'?(choices.length&&rng()<.45?choices[Math.floor(rng()*choices.length)]:null):o.claim;if(game.templeChoice()&&(game.players[game.turn].left>1||game.deck.length<8)){game.settleTemple();return;}if(game.farmEnabled&&game.farmChoices().length){let {x,y}=game.pending,remaining=game.deck.length,own=game.players[game.turn].left;let best=null;for(let c of game.farmChoices()){let z=Farm.region(game.b,x,y,c),v=3*z.cities.length+Math.min(2,z.nodes.length*.06)*remaining/(remaining+12);if(!best||v>best.v)best={c,v}}let immediate=choices.includes(i)?game.b.region(x,y,i):null;let threshold=immediate?(immediate.open?1.5:immediate.score+1):1;if(own<=2&&remaining>8)threshold+=2;if(best.v>threshold&&(level!=='child'||rng()<.35)){game.settleFarm(best.c);return;}}game.settle(choices.includes(i)?i:null);}
if(typeof module!=='undefined')module.exports={Game,chooseAI,aiMove};

(function(root){
const groups={straight:[[0,1],[2,3]],bend:[[1],[0,2,3]],roadend:[[0,1,2,3]],castle:[[0,1,2,3]],castlewide:[[0,2,3]],split:[[0,1,2,3]],meadow:[[0,1,2,3]],temple:[[0,1,2,3]],cross:[[0],[1],[2],[3]],cityroad:[[0,1,2,3]],citycap:[[2,3]],cityfull:[],junction:[[1],[2],[0,3]]};
const sides=[[0,1],[1,2],[2,3],[3,0]],dirs=[[0,-1],[1,0],[0,1],[-1,0]];
function topology(t){return groups[t.id].map(g=>g.map(c=>(c+t.r)%4));}
function region(board,x,y,c){let seen=new Set(),cities=new Set(),queue=[[x,y,c]];while(queue.length){let [a,b,k]=queue.pop(),t=board.m.get(a+','+b);if(!t)continue;let g=topology(t).find(g=>g.includes(k));if(!g)continue;for(let j of g){let id=a+','+b+':'+j;if(seen.has(id))continue;seen.add(id);for(let i=0;i<4;i++){let p=sides[i].indexOf(j);if(p<0)continue;if(t.e[i]==='C'){let z=board.region(a,b,t.g.findIndex(g=>g.includes(i)));if(!z.open)cities.add(z.nodes.slice().sort()[0]);continue;}let [dx,dy]=dirs[i];if(board.m.has((a+dx)+','+(b+dy)))queue.push([a+dx,b+dy,sides[(i+2)%4][1-p]]);}}}return {nodes:[...seen],cities:[...cities]};}
function score(board,claims,n){let points=Array(n).fill(0),seen=new Set();for(let [id] of claims){if(seen.has(id))continue;let [xy,c]=id.split(':'),[x,y]=xy.split(',').map(Number),z=region(board,x,y,+c),counts=Array(n).fill(0);for(let k of z.nodes){seen.add(k);if(claims.has(k))counts[claims.get(k)]++;}let max=Math.max(...counts);counts.forEach((v,i)=>{if(max&&v===max)points[i]+=3*z.cities.length});}return points;}
function choices(board,claims,x,y,available){if(available<=0)return [];let t=board.m.get(x+','+y);if(!t)return [];return topology(t).map(g=>g[0]).filter(c=>!region(board,x,y,c).nodes.some(k=>claims.has(k)));}
function claim(board,claims,x,y,c,player,available){if(!choices(board,claims,x,y,available).includes(c))return false;claims.set(x+','+y+':'+c,player);return true;}
root.Farm={topology,region,score,choices,claim};if(typeof module!=='undefined')module.exports=root.Farm;
})(globalThis);
(function(root){function withFarms(Base){return class extends Base{constructor(n,count,supply,rng,enabled=true){super(n,count,supply,rng);this.farmEnabled=enabled;this.farmClaims=new Map();this.templeClaims=new Map();if(this.done&&enabled)this.farmPoints=Array(n).fill(0);}templeChoice(){return !!(this.pending&&!this.done&&this.players[this.turn].left&&this.b.m.get(this.pending.x+','+this.pending.y).id==='temple');}settleTemple(){if(!this.templeChoice())throw Error('Temple claim');this.templeClaims.set(this.pending.x+','+this.pending.y,this.turn);this.players[this.turn].left--;this.settle(null);}templeValue(k){let [x,y]=k.split(',').map(Number),v=0;for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++)if(this.b.m.has((x+dx)+','+(y+dy)))v++;return v;}regions(final){super.regions(final);if(!this.templeClaims)return;for(let [k,i] of this.templeClaims){let v=this.templeValue(k);if(v===9||final){let p=this.players[i];p.score+=v;p.breakdown.temple+=v;p.left++;this.templeClaims.delete(k)}}}farmChoices(){if(!this.farmEnabled||!this.pending||this.done)return [];let {x,y}=this.pending;return Farm.choices(this.b,this.farmClaims,x,y,this.players[this.turn].left);}settleFarm(c){if(!this.farmChoices().includes(c))throw Error('Illegal farm claim');let {x,y}=this.pending;if(!Farm.claim(this.b,this.farmClaims,x,y,c,this.turn,this.players[this.turn].left))throw Error('Farm claim failed');this.players[this.turn].left--;super.settle(null);}finish(){if(this.done)return;super.finish();if(this.farmEnabled&&this.farmClaims){let points=Farm.score(this.b,this.farmClaims,this.players.length);points.forEach((v,i)=>{this.players[i].score+=v;this.players[i].breakdown.farm+=v});this.farmPoints=points;}}};}root.withFarms=withFarms;if(typeof module!=='undefined')module.exports=withFarms;})(globalThis);
// Research only: ports 0,1=N; 2,3=E; 4,5=S; 6,7=W, clockwise.
// Each entry: farm ports, adjacent city edge indices.
const layouts={
straight:[[[0,1,2,7],[]],[[3,4,5,6],[]]],
bend:[[[1,2],[]],[[0,3,4,5,6,7],[]]],
roadend:[[[0,1,2,3,4,5,6,7],[]]],
castle:[[[2,3,4,5,6,7],[0]]],
castlewide:[[[4,5,6,7],[0,1]]],
split:[[[2,3,6,7],[0,2]]],
meadow:[[[0,1,2,3,4,5,6,7],[]]],
temple:[[[0,1,2,3,4,5,6,7],[]]],
cross:[[[7,0],[]],[[1,2],[]],[[3,4],[]],[[5,6],[]]],
cityroad:[[[2,3,4],[0]],[[5,6,7],[0]]],
citycap:[[[6,7],[0,1,2]]],
cityfull:[],
junction:[[[1,2],[]],[[3,4],[]],[[5,6,7,0],[]]]
};
function topology(t){return layouts[t.id].map(([p,c])=>({ports:p.map(i=>(i+2*t.r)%8),cities:c.map(i=>(i+t.r)%4)}))}
function region(b,x,y,j){let seen=new Set(),cities=new Set(),q=[[x,y,j]];while(q.length){let [a,d,k]=q.pop(),id=a+','+d+':'+k;if(seen.has(id))continue;let t=b.m.get(a+','+d),g=topology(t)[k];seen.add(id);for(let e of g.cities){let z=b.region(a,d,t.g.findIndex(v=>v.includes(e)));if(!z.open)cities.add(z.nodes.slice().sort()[0])}for(let p of g.ports){let e=p>>1,[dx,dy]=[[0,-1],[1,0],[0,1],[-1,0]][e],n=b.m.get((a+dx)+','+(d+dy));if(!n)continue;let opposite=(((e+2)%4)*2)+(1-p%2),i=topology(n).findIndex(v=>v.ports.includes(opposite));if(i>=0)q.push([a+dx,d+dy,i])}}return {nodes:[...seen],cities:[...cities]}}

function scoreV2(b,claims,n){let out=Array(n).fill(0),seen=new Set();for(let [id] of claims){if(seen.has(id))continue;let [xy,j]=id.split(':'),[x,y]=xy.split(',').map(Number),z=region(b,x,y,+j),counts=Array(n).fill(0);for(let k of z.nodes){seen.add(k);if(claims.has(k))counts[claims.get(k)]++}let max=Math.max(...counts);counts.forEach((v,i)=>{if(max&&v===max)out[i]+=3*z.cities.length})}return out}

const OldFarm=globalThis.Farm;
const NewFarm={region,score:scoreV2,choices(b,c,x,y,left){return left?topology(b.m.get(x+','+y)).map((_,i)=>i).filter(i=>!region(b,x,y,i).nodes.some(k=>c.has(k))):[]},claim(b,c,x,y,i,p,left){if(!this.choices(b,c,x,y,left).includes(i))return false;c.set(x+','+y+':'+i,p);return true}};
function run(start,count){let out=[];for(let seed=start;seed<start+count;seed++)for(let version of ['old','new']){globalThis.Farm=version==='old'?OldFarm:NewFarm;let state=seed+1,rng=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296);let g=new (withFarms(Game))(4,72,7,rng,true);let turns=0;while(!g.done){aiMove(g,'normal',rng);turns++;if(turns>72)throw Error('turns')}let max=0,seen=new Set(),regions=0;for(let [k,t] of g.b.m){let [x,y]=k.split(',').map(Number);let ids=version==='new'?topology(t).map((_,i)=>i):OldFarm.topology(t).map(q=>q[0]);for(let i of ids){let z=Farm.region(g.b,x,y,i);if(z.nodes.some(n=>seen.has(n)))continue;z.nodes.forEach(n=>seen.add(n));regions++;max=Math.max(max,new Set(z.nodes.map(n=>n.split(':')[0])).size)}}for(let p of g.players)if(p.score!==Object.values(p.breakdown).reduce((a,b)=>a+b,0))throw Error('score');out.push({seed,version,tiles:g.b.m.size,max,regions,farm:g.players.reduce((a,p)=>a+p.breakdown.farm,0),total:g.players.reduce((a,p)=>a+p.score,0)})}return out}


function strategyRun(start,count){let out=[];const names=['farm','city','road','balanced'];for(let seed=start;seed<start+count;seed++)for(let version of ['old','new']){globalThis.Farm=version==='old'?OldFarm:NewFarm;let state=seed+1,rng=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296);let g=new (withFarms(Game))(4,72,7,rng,true),strategies=names.map((_,i)=>names[(i+seed)%4]);while(!g.done){let o=chooseAI(g,'normal',rng);g.place(o.x,o.y,o.r);let {x,y}=g.pending,p=g.players[g.turn],style=strategies[g.turn],best={v:0,kind:'skip'},remaining=g.deck.length;function offer(kind,id,v){if(v>best.v)best={kind,id,v}}for(let i of g.choices()){let z=g.b.region(x,y,i),kind=z.kind==='C'?'city':'road',v=z.open?z.cells.length*(kind==='city'?2:1)/(1+z.open)*.65:z.score;offer(kind,i,v*(style===kind?1.7:1)-(z.open&&p.left<=2?1.2:0))}if(g.templeChoice())offer('temple',0,p.left>1?2.5:.2);for(let i of g.farmChoices()){let z=Farm.region(g.b,x,y,i),v=(3*z.cities.length+Math.min(2,z.nodes.length*.06)*remaining/(remaining+12))*(style==='farm'?1.7:1)-(p.left<=2&&remaining>8?2:0)-1;offer('farm',i,v)}if(best.kind==='farm')g.settleFarm(best.id);else if(best.kind==='temple')g.settleTemple();else g.settle(best.kind==='skip'?null:best.id)}let max=Math.max(...g.players.map(p=>p.score)),ties=g.players.filter(p=>p.score===max).length;g.players.forEach((p,i)=>{if(p.score!==Object.values(p.breakdown).reduce((a,b)=>a+b,0))throw Error('score');out.push({seed,version,strategy:strategies[i],score:p.score,farm:p.breakdown.farm,win:p.score===max?1/ties:0})})}return out}

console.log(JSON.stringify(strategyRun(0,40)));