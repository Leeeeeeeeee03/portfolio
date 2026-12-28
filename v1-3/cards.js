const motion=matchMedia('(prefers-reduced-motion:no-preference)')
const mouse=matchMedia('(hover:hover) and (pointer:fine)')
let overlay
for(const card of document.querySelectorAll('.sheet')){
 const images=[...card.querySelectorAll('img')]
 let timer,i=0
 function choose(n){images[i].classList.remove('front');i=n;images[i].classList.add('front')}
 function stopCycle(){clearInterval(timer);choose(0)}
 card.addEventListener('pointerenter',e=>{
   if(images.length>1&&mouse.matches&&motion.matches&&e.pointerType!=='touch'){
     clearInterval(timer)
     timer=setInterval(()=>choose((i+1)%images.length),2600)
   }
 })
 card.addEventListener('pointerleave',stopCycle)
 window.addEventListener('pagehide',stopCycle)
 card.addEventListener('click',e=>{
   if(!mouse.matches||!motion.matches||!e.detail||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey||!images[i].naturalWidth||!card.animate)return
   e.preventDefault()
   if(overlay)return
   clearInterval(timer)
   const box=card.querySelector('.visual').getBoundingClientRect()
   overlay=images[i].cloneNode()
   Object.assign(overlay.style,{position:'fixed',zIndex:20,objectFit:'cover',left:box.x+'px',top:box.y+'px',width:box.width+'px',height:box.height+'px'})
   document.body.append(overlay)
   const dest=card.href
   const zoom=overlay.animate([{}, {left:'0px',top:'0px',width:'100vw',height:'100vh',filter:'brightness(.4)'}],{duration:500,fill:'forwards',easing:'cubic-bezier(.62,0,.28,1)'})
   zoom.onfinish=()=>location.assign(dest)
 })
}
window.addEventListener('pageshow',()=>{overlay?.remove();overlay=null})
