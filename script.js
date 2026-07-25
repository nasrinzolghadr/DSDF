const c=document.getElementById('paint');
const ctx=c.getContext('2d');
c.width=600;c.height=600;
let draw=false,color='#ff3366',size=10;
document.getElementById('color').oninput=e=>color=e.target.value;
document.getElementById('size').oninput=e=>size=e.target.value;
c.onpointerdown=e=>{draw=true;paint(e)};
c.onpointerup=()=>draw=false;
c.onpointermove=e=>{if(draw)paint(e)};
function paint(e){
 let r=c.getBoundingClientRect();
 ctx.fillStyle=color;
 ctx.beginPath();
 ctx.arc((e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height,size,0,7);
 ctx.fill();
}
function showCanvas(){
 document.getElementById('home').classList.add('hidden');
 document.getElementById('canvasPage').classList.remove('hidden');
}
function clearCanvas(){ctx.clearRect(0,0,c.width,c.height)}
function saveDrawing(){
 let img=c.toDataURL();
 localStorage.setItem('drawing',img);
 document.getElementById('gallery').innerHTML='<img src="'+img+'">';
}
if('serviceWorker' in navigator) navigator.serviceWorker.register('service-worker.js');
