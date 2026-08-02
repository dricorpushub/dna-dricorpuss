const pages=[...document.querySelectorAll('.page')];
const nextBtn=document.getElementById('nextBtn');
const prevBtn=document.getElementById('prevBtn');
const progressFill=document.getElementById('progressFill');
const progressText=document.getElementById('progressText');
const navList=document.getElementById('navList');
const sidebar=document.getElementById('sidebar');
const overlay=document.getElementById('overlay');
let current=0;

function render(){
  pages.forEach((p,i)=>p.classList.toggle('active',i===current));
  progressFill.style.width=((current+1)/pages.length*100)+'%';
  progressText.textContent=`${current+1} / ${pages.length}`;
  [...navList.children].forEach((b,i)=>b.classList.toggle('current',i===current));
  prevBtn.style.opacity=current===0?.25:1;
  nextBtn.style.opacity=current===pages.length-1?.25:1;
}
function go(i){current=Math.max(0,Math.min(pages.length-1,i));render()}
pages.forEach((p,i)=>{
  const b=document.createElement('button');
  b.textContent=`${String(i+1).padStart(2,'0')} · ${p.dataset.title}`;
  b.onclick=()=>{go(i);closeMenu()};
  navList.appendChild(b);
});
nextBtn.onclick=()=>go(current+1);
prevBtn.onclick=()=>go(current-1);
document.querySelectorAll('.next-trigger').forEach(b=>b.onclick=()=>go(current+1));
document.addEventListener('keydown',e=>{
  if(['ArrowRight','PageDown',' '].includes(e.key)) go(current+1);
  if(['ArrowLeft','PageUp'].includes(e.key)) go(current-1);
});
document.addEventListener('wheel',e=>{
  if(Math.abs(e.deltaY)<25)return;
  if(window._wheelLock)return;
  window._wheelLock=true;
  go(current+(e.deltaY>0?1:-1));
  setTimeout(()=>window._wheelLock=false,700);
},{passive:true});
let startX=0;
document.addEventListener('touchstart',e=>startX=e.changedTouches[0].screenX,{passive:true});
document.addEventListener('touchend',e=>{
  const d=e.changedTouches[0].screenX-startX;
  if(Math.abs(d)>50)go(current+(d<0?1:-1));
},{passive:true});
function openMenu(){sidebar.classList.add('open');overlay.classList.add('show')}
function closeMenu(){sidebar.classList.remove('open');overlay.classList.remove('show')}
document.getElementById('menuBtn').onclick=openMenu;
document.getElementById('closeMenu').onclick=closeMenu;
overlay.onclick=closeMenu;
document.getElementById('fullscreenBtn').onclick=()=>{
  if(!document.fullscreenElement)document.documentElement.requestFullscreen?.();
  else document.exitFullscreen?.();
};
document.getElementById('printBtn').onclick=()=>window.print();
document.getElementById('finishBtn').onclick=()=>{
  document.getElementById('successMessage').classList.add('show');
};
render();
