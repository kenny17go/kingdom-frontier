const assert=require('node:assert/strict');const B=require('../engine/base72.js');
assert.equal(B.types.length,24);assert.equal(B.makeDeck().length,71);
for(const t of B.types)assert.equal(B.makeDeck().filter(x=>x===t.id).length,t.count-t.start);
for(const n of [35,71,107])assert.equal(B.makeDeck(n).length,n);
for(const t of B.types)for(let r=0;r<4;r++){const q=B.tile(t.id,r),p=q.farms.flatMap(f=>f.ports);assert.equal(new Set(p).size,p.length);for(let i=0;i<8;i++)assert.equal(p.includes(i),q.e[Math.floor(i/2)]!=='C')}
const board={m:new Map([['0,0',B.tile('D')]]),region:()=>({open:0,nodes:['city']})};
assert.equal(B.region(board,0,0,0).cities.length,0);assert.equal(B.region(board,0,0,1).cities.length,1);
assert.deepEqual(B.score(board,new Map([['0,0:1',0]]),2),[3,0]);
assert.deepEqual(B.score(board,new Map([['0,0:1',0],['0,0:4',1]]),2),[3,3]);
assert.equal(B.choices(board,new Map([['0,0:1',0]]),0,0,7).length,1);
board.m.set('0,-1',B.tile('U'));assert(B.region(board,0,0,0).nodes.includes('0,-1:5'));assert(!B.region(board,0,0,0).nodes.includes('0,-1:4'));
console.log('Base72 regression passed');
