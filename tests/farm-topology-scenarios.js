(function(root){
const dirs=[[0,-1],[1,0],[0,1],[-1,0]], key=(x,y)=>`${x},${y}`;
const types=[{id:'straight',e:'GRGR',g:[[1,3]]},{id:'bend',e:'RRGG',g:[[0,1]]},{id:'roadend',e:'RGGG',g:[[0]]},{id:'castle',e:'CGGG',g:[[0]]},{id:'castlewide',e:'CCGG',g:[[0,1]]},{id:'split',e:'CGCG',g:[[0],[2]]},{id:'meadow',e:'GGGG',g:[]},{id:'temple',e:'GGGG',g:[]},{id:'cross',e:'RRRR',g:[[0],[1],[2],[3]]},{id:'cityroad',e:'CGRG',g:[[0],[2]]},{id:'citycap',e:'CCCG',g:[[0,1,2]]},{id:'cityfull',e:'CCCC',g:[[0,1,2,3]]},{id:'junction',e:'RRRG',g:[[0],[1],[2]]}];
function tile(id,r=0){const t=types.find(t=>t.id===id);if(!t)throw Error('Unknown tile');r=((r%4)+4)%4;return {id,r,e:Array.from({length:4},(_,i)=>t.e[(i-r+4)%4]),g:t.g.map(g=>g.map(i=>(i+r)%4))};}
class Board{constructor(){this.m=new Map();this.m.set('0,0',tile('straight'));} legal(x,y,t){if(this.m.has(key(x,y)))return false;let adjacent=false;for(let i=0;i<4;i++){const [dx,dy]=dirs[i],n=this.m.get(key(x+dx,y+dy));if(n){adjacent=true;if(n.e[(i+2)%4]!==t.e[i])return false;}}return adjacent;} place(x,y,t){if(!this.legal(x,y,t))throw Error('Illegal placement');this.m.set(key(x,y),t);} options(id){const out=[],seen=new Set();for(const k of this.m.keys()){const [x,y]=k.split(',').map(Number);for(const [dx,dy] of dirs){const a=x+dx,b=y+dy,k2=key(a,b);if(seen.has(k2))continue;seen.add(k2);for(let r=0;r<4;r++)if(this.legal(a,b,tile(id,r)))out.push({x:a,y:b,r});}}return out;} region(x,y,g){const seen=new Set(),cells=new Set();let open=0,kind;const visit=(a,b,j)=>{const k=key(a,b),n=this.m.get(k),id=k+':'+j;if(seen.has(id))return;seen.add(id);cells.add(k);kind=n.e[n.g[j][0]];for(const i of n.g[j]){const [dx,dy]=dirs[i],p=this.m.get(key(a+dx,b+dy));if(!p){open++;continue;}const q=p.g.findIndex(s=>s.includes((i+2)%4));if(q<0)throw Error('Invalid region');visit(a+dx,b+dy,q);}};visit(x,y,g);return {kind,open,cells:[...cells],nodes:[...seen],score:open?0:cells.size*(kind==='C'?2:1)};} }
root.Kingdom={Board,tile,types};if(typeof module!=='undefined')module.exports=root.Kingdom;
})(globalThis);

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
function verify(){let checks=0;for(let t of Kingdom.types)for(let r=0;r<4;r++){let v=Kingdom.tile(t.id,r),g=topology(v),p=g.flatMap(x=>x.ports);if(new Set(p).size!==p.length)throw Error('duplicate '+t.id);for(let i=0;i<8;i++)if(p.includes(i)!==(v.e[i>>1]!=='C'))throw Error('port '+t.id);for(let x of g)for(let e of x.cities)if(v.e[e]!=='C')throw Error('city');checks++}let b=new Kingdom.Board();b.m.clear();b.m.set('0,0',Kingdom.tile('temple'));b.m.set('1,0',Kingdom.tile('split'));b.m.set('2,0',Kingdom.tile('meadow'));if(region(b,0,0,0).nodes.length!==3)throw Error('split corridor');checks++;b.m.clear();b.m.set('0,0',Kingdom.tile('cityroad'));if(region(b,0,0,0).nodes.includes('0,0:1'))throw Error('road separation');checks++;return checks}

console.log('Checks:',verify());
function scoreV2(b,claims,n){let out=Array(n).fill(0),seen=new Set();for(let [id] of claims){if(seen.has(id))continue;let [xy,j]=id.split(':'),[x,y]=xy.split(',').map(Number),z=region(b,x,y,+j),counts=Array(n).fill(0);for(let k of z.nodes){seen.add(k);if(claims.has(k))counts[claims.get(k)]++}let max=Math.max(...counts);counts.forEach((v,i)=>{if(max&&v===max)out[i]+=3*z.cities.length})}return out}
function scenarios(){let n=0;const check=(v,msg)=>{if(!v)throw Error(msg);n++};const board=()=>{let b=new Kingdom.Board();b.m.clear();return b};const put=(b,x,y,id,r=0)=>b.m.set(x+','+y,Kingdom.tile(id,r));for(let r=0;r<4;r++){let b=board();put(b,0,0,'castle',r);let [dx,dy]=[[0,-1],[1,0],[0,1],[-1,0]][r];put(b,dx,dy,'castle',(r+2)%4);check(region(b,0,0,0).cities.length===1,'closed');check(scoreV2(b,new Map([['0,0:0',0]]),2)[0]===3,'score');put(b,dx,dy,'castlewide',(r+2)%4);check(region(b,0,0,0).cities.length===0,'open')}let b=board();put(b,0,0,'straight');check(region(b,0,0,0).nodes.length===1,'separate');put(b,1,0,'roadend',3);check(region(b,0,0,0).nodes.includes('0,0:1'),'merge');b=board();put(b,0,0,'castle');put(b,0,-1,'castle',2);put(b,1,0,'meadow');put(b,1,-1,'meadow');check(region(b,0,0,0).cities.length===1,'dedup');let c=new Map([['0,0:0',0],['0,-1:0',1]]);check(scoreV2(b,c,2).join(',')==='3,3','tie');c.set('1,0:0',0);check(scoreV2(b,c,2).join(',')==='3,0','majority');check(scoreV2(b,new Map(),2).join(',')==='0,0','empty');return n}
console.log('Scenario checks:',scenarios());