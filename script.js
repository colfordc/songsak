window.addEventListener('DOMContentLoaded',()=>{
const lb=document.getElementById('lightbox');
const li=lb.querySelector('img');
document.querySelectorAll('section img,.grid img').forEach(img=>{
img.addEventListener('click',()=>{li.src=img.src;lb.classList.add('active');});
});
function close(){lb.classList.remove('active');li.src='';}
lb.addEventListener('click',close);
document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
});