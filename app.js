const $=s=>document.querySelector(s)
let en=new URLSearchParams(location.search).get('lang')==='en'
function language(){
 document.documentElement.lang=en?'en':'ko'
 $('#lang').textContent=en?'EN / KR':'KR / EN'
 document.querySelectorAll('a[href*=".html"]').forEach(a=>a.search=en?'?lang=en':'')
}
$('#lang').onclick=()=>{en=!en;language()}
language()

if($('#viewer')){
 const viewer=$('#viewer'), photos=[...document.querySelectorAll('.feed a:not(.ig)')]
 let i=0,start
 function show(n){
  i=(n+photos.length)%photos.length
  const photo=viewer.querySelector('img')
  photo.src=photos[i].href
  photo.alt=photos[i].firstElementChild.alt
  viewer.querySelector('output').value=String(i+1).padStart(2,'0')+' / '+photos.length
 }
 photos.forEach((a,n)=>a.onclick=e=>{if(e.ctrlKey||e.metaKey)return;e.preventDefault();show(n);viewer.showModal()})
 $('.dismiss').onclick=()=>viewer.close()
 $('.prev').onclick=()=>show(i-1)
 $('.next').onclick=()=>show(i+1)
 viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
 viewer.onkeydown=e=>{if(e.key==='ArrowRight')show(i+1);if(e.key==='ArrowLeft')show(i-1)}
 viewer.ontouchstart=e=>start=e.touches[0].clientX
 viewer.ontouchend=e=>{let diff=e.changedTouches[0].clientX-start;if(Math.abs(diff)>55)show(i-Math.sign(diff))}
}
if($('#home')&&matchMedia('(prefers-reduced-motion:no-preference)').matches){
 const mark=$('.mark'), cloth=$('.cloth'), header=$('header')
 const position=()=>{mark.style.setProperty('--mx',(innerWidth/2-header.offsetLeft-mark.offsetWidth/2)+'px');mark.style.setProperty('--my',(innerHeight-header.offsetHeight)/2+'px')}
 position();addEventListener('resize',position)
 let x=.75,y=.65,tx=x,ty=y,raf=0
 function move(){
  x+=(tx-x)*.084;y+=(ty-y)*.084
  for(const [key,val] of Object.entries({lx:x*100+'%',ly:y*100+'%',dx:(.75-x)*23+'px',dy:(.65-y)*18+'px',bend:(x-.75)*2.4+'deg'}))cloth.style.setProperty('--'+key,val)
  raf=Math.abs(x-tx)+Math.abs(y-ty)>.001?requestAnimationFrame(move):0
 }
 function aim(a,b){tx=a;ty=b;if(!raf)raf=requestAnimationFrame(move)}
 document.addEventListener('pointermove',e=>aim(e.clientX/innerWidth,e.clientY/innerHeight))
 document.addEventListener('pointerleave',()=>aim(.75,.65))
 document.addEventListener('pointerup',e=>{if(e.pointerType==='touch')aim(.75,.65)})
}
