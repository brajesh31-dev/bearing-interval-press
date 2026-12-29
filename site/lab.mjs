import {Press,measure} from './model.mjs';
const $=id=>document.getElementById(id),press=new Press(),ns='http://www.w3.org/2000/svg';
let selected=0;
function svg(tag,attrs){let e=document.createElementNS(ns,tag);for(let [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));return e;}
function draft(){return {left:$('left').value,right:$('right').value,offset:$('offset').valueAsNumber,target:$('target').valueAsNumber};}
function sync(){for(let k of ['left','right','offset','target'])$(k).value=String(press.current[k]);preview();}
function preview(){let c=draft(),r=measure(c);$('offset-value').textContent=String(c.offset);$('target-value').textContent=String(c.target);$('suggested').textContent=String(r.recommendation);}
function inspect(r){let row=r.rows[selected];$('inspection').textContent='Row '+(selected+1)+': left ['+row.l0+', '+row.l1+'), right ['+row.r0+', '+row.r1+'), clearance '+row.clearance+', overlap '+row.overlap;let line=$('inspection-line');line.setAttribute('y',String(5+selected*24));$('row').value=String(selected);}
function render(){let r=measure(press.current),f=document.createDocumentFragment(),ledger=document.createDocumentFragment();for(const row of r.rows){let y=8+row.i*24;for(const [side,x,w] of [['left',row.l0,row.l1-row.l0],['right',row.r0,row.r1-row.r0]])f.append(svg('rect',{x:16+x*22,y,width:w*22,height:18,'data-side':side,'data-row':row.i,'class':side}));if(row.overlap>0)f.append(svg('rect',{x:16+Math.max(row.l0,row.r0)*22,y,width:row.overlap*22,height:18,class:'overlap','data-row':row.i}));let li=document.createElement('li');li.textContent='Row '+(row.i+1)+' / clearance '+row.clearance+' / overlap '+row.overlap;ledger.append(li);}
 $('marks').replaceChildren(f);$('ledger').replaceChildren(ledger);for(let k of ['min','overlap','meeting','recommendation'])$(k).textContent=String(r[k]);$('applied').textContent=r.c.left+' / '+r.c.right+' / '+r.c.offset+' / '+r.c.target;$('undo').disabled=!press.history.length;$('history').textContent=String(press.history.length);inspect(r);
}
for(let k of ['left','right','offset','target'])$(k).addEventListener('input',()=>{preview();$('status').textContent='Draft changed. Apply to print.'});
$('suggest').addEventListener('click',()=>{$('offset').value=String(measure(draft()).recommendation);preview();$('status').textContent='Minimum compliant draft offset selected.'});
$('apply').addEventListener('click',()=>{let changed=press.apply(draft());sync();render();$('status').textContent=changed?'Pair printed.':'Settings unchanged.'});
$('undo').addEventListener('click',()=>{if(press.undo()){sync();render();$('status').textContent='Previous proof restored.'}});
$('reset').addEventListener('click',()=>{press.reset();selected=0;sync();render();$('status').textContent='Opening pair restored.'});
$('row').addEventListener('input',()=>{selected=$('row').valueAsNumber;inspect(measure(press.current));});sync();render();
