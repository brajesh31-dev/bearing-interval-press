// Each mark is an invented piecewise constant seven-row silhouette, with half-open unit intervals.
export const marks=Object.freeze(Object.fromEntries(Object.entries({
 crown:[[1,5],[0,6],[1,5],[2,4],[2,4],[1,5],[1,5]],
 fork:[[0,2],[0,3],[1,4],[2,5],[2,6],[1,5],[0,4]],
 gate:[[2,6],[1,6],[0,5],[0,4],[1,4],[2,5],[3,6]],
 step:[[0,3],[0,3],[1,4],[1,4],[2,5],[2,5],[3,6]]
}).map(([k,rows])=>[k,Object.freeze(rows.map(Object.freeze))])));
export const initial=Object.freeze({left:'crown',right:'gate',offset:6,target:1});
export function normalize(c){if(!Object.hasOwn(marks,c.left)||!Object.hasOwn(marks,c.right)||!Number.isFinite(c.offset)||!Number.isFinite(c.target))throw Error('Invalid mark settings');return Object.freeze({left:c.left,right:c.right,offset:Math.max(3,Math.min(12,Math.round(c.offset))),target:Math.max(0,Math.min(4,Math.round(c.target)))});}
export function measure(input){const c=normalize(input),a=marks[c.left],b=marks[c.right];let recommendation=3;
 const rows=a.map(([l0,l1],i)=>{let [r0,r1]=b[i];recommendation=Math.max(recommendation,l1-r0+c.target);r0+=c.offset;r1+=c.offset;return {i,l0,l1,r0,r1,clearance:r0-l1,overlap:Math.max(0,Math.min(l1,r1)-Math.max(l0,r0))};});
 return {c,rows,recommendation,min:Math.min(...rows.map(r=>r.clearance)),overlap:rows.reduce((sum,r)=>sum+r.overlap,0),meeting:rows.filter(r=>r.clearance>=c.target).length};
}
export class Press{constructor(){this.reset()}reset(){this.current=initial;this.history=[]}apply(c){let next=normalize(c);if(Object.keys(next).every(k=>next[k]===this.current[k]))return false;this.history.push(this.current);if(this.history.length>32)this.history.shift();this.current=next;return true}undo(){if(!this.history.length)return false;this.current=this.history.pop();return true}}
