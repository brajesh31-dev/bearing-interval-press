import test from 'node:test';
import assert from 'node:assert/strict';
import {marks,initial,measure,Press,normalize} from '../site/model.mjs';
function occupy([a,b],shift){return Array.from({length:20},(_,i)=>i>=a+shift&&i<b+shift);}
function oracle(left,right,offset,target){
 const rows=marks[left].map((a,i)=>{let A=occupy(a,0),B=occupy(marks[right][i],offset),clearance=B.indexOf(true)-(1+A.lastIndexOf(true)),overlap=A.filter((v,x)=>v&&B[x]).length;return {clearance,overlap};});
 return {min:Math.min(...rows.map(r=>r.clearance)),overlap:rows.reduce((n,r)=>n+r.overlap,0),meeting:rows.filter(r=>r.clearance>=target).length,rows};
}
test('every 4×4 pair, 10 offsets, 5 targets and 7 row occupancy oracle',()=>{
 let count=0;for(let left of Object.keys(marks))for(let right of Object.keys(marks))for(let offset=3;offset<=12;offset++)for(let target=0;target<=4;target++){let expected=oracle(left,right,offset,target),actual=measure({left,right,offset,target});
 for(let k of ['min','overlap','meeting'])assert.equal(actual[k],expected[k]);assert.deepEqual(actual.rows.map(({clearance,overlap})=>({clearance,overlap})),expected.rows);
 let feasible=[];for(let o=3;o<=12;o++)if(oracle(left,right,o,target).meeting===7)feasible.push(o);assert.equal(actual.recommendation,feasible[0]);count++;
 }assert.equal(count,800);
});
test('opening and compressed crown-gate',()=>{let a=measure(initial),b=measure({...initial,offset:3});assert.deepEqual([a.min,a.overlap,a.meeting,a.recommendation],[1,0,7,6]);assert.deepEqual([b.min,b.overlap,b.meeting,b.recommendation],[-2,5,1,6]);assert.deepEqual(b.rows.map(r=>r.overlap),[0,2,2,1,0,0,0])});
test('higher target recommends nine',()=>{let a=measure({...initial,offset:3,target:4});assert.equal(a.recommendation,9);let b=measure({...a.c,offset:9});assert.deepEqual([b.min,b.overlap,b.meeting],[4,0,7]);});
test('half-open boundary and no overlap at touch',()=>{let a=measure({...initial,offset:3});assert.equal(a.rows[0].clearance,0);assert.equal(a.rows[0].overlap,0);assert.ok(a.rows.every(r=>r.l0<r.l1&&r.r0<r.r1));});
test('undo history and no-op',()=>{let p=new Press();assert.equal(p.apply(initial),false);p.apply({...initial,offset:3});assert.equal(p.history.length,1);assert.ok(p.undo());assert.deepEqual(p.current,initial);for(let j=0;j<35;j++)p.apply({...initial,offset:3+j%2});assert.equal(p.history.length,32);p.reset();assert.deepEqual(p.current,initial);assert.equal(p.history.length,0);});
test('validation and bounded integer normalization',()=>{assert.throws(()=>normalize({...initial,left:'fake'}));assert.throws(()=>normalize({...initial,target:NaN}));assert.equal(normalize({...initial,offset:-3,target:12}).offset,3);assert.equal(normalize({...initial,offset:100,target:12}).target,4);});
