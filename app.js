const ui=document.getElementById('ui');const out=document.getElementById('out');
ui.innerHTML='<div id="grid" class="grid"></div><button id="clear">Clear Blocks</button><button id="solve">Solve BFS</button>';
const grid=document.getElementById('grid');const w=10,h=10;const key=(x,y)=>`${x},${y}`;
let blocks=new Set();
for(let y=0;y<h;y++)for(let x=0;x<w;x++){const c=document.createElement('button');c.className='cell';c.dataset.x=x;c.dataset.y=y;if(x===0&&y===0)c.textContent='S';if(x===w-1&&y===h-1)c.textContent='E';grid.appendChild(c)}
function paint(path=new Set()){for(const c of grid.children){const x=+c.dataset.x,y=+c.dataset.y,k=key(x,y);c.classList.remove('path','block');if(blocks.has(k))c.classList.add('block');if(path.has(k))c.classList.add('path');}}
function solve(){const q=[[0,0]],seen=new Set([key(0,0)]),prev=new Map();const dirs=[[1,0],[-1,0],[0,1],[0,-1]];while(q.length){const [x,y]=q.shift();if(x===w-1&&y===h-1){let cur=key(x,y),path=new Set([cur]);while(prev.has(cur)){cur=prev.get(cur);path.add(cur);}return path;}for(const[dX,dY]of dirs){const nx=x+dX,ny=y+dY,k=key(nx,ny);if(nx<0||ny<0||nx>=w||ny>=h||blocks.has(k)||seen.has(k))continue;seen.add(k);prev.set(k,key(x,y));q.push([nx,ny]);}}return new Set();}
ui.onclick=e=>{const cell=e.target.closest('.cell');if(cell){const x=+cell.dataset.x,y=+cell.dataset.y;if((x===0&&y===0)||(x===w-1&&y===h-1))return;const k=key(x,y);blocks.has(k)?blocks.delete(k):blocks.add(k);paint();}
if(e.target.id==='clear'){blocks.clear();paint();out.textContent='Cleared blocks.';}
if(e.target.id==='solve'){const p=solve();paint(p);out.textContent=p.size?`Path length: ${p.size-1}`:'No path found';}};
paint();
