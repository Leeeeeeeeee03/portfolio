(()=>{
 const one=s=>document.querySelector(s),many=s=>[...document.querySelectorAll(s)]
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return
 if('IntersectionObserver' in window){
  const appear=new IntersectionObserver(items=>items.forEach(({target,isIntersecting})=>{
   if(isIntersecting){target.classList.add('arriving');appear.unobserve(target)}
  }))
  many('.plates img,.slides img,.team img,.tile img,.films video,.screen img').forEach(img=>{
   if(img.getBoundingClientRect().top>=innerHeight)appear.observe(img)
  })
  const timeline=new IntersectionObserver(items=>items.forEach(e=>e.target.classList.toggle('in-view',e.isIntersecting)),{rootMargin:'-27% 0px -46% 0px'})
  many('.role').forEach(r=>timeline.observe(r))
 }
 if(!matchMedia('(pointer:fine) and (hover:hover)').matches)return
 const mark=one('.wordmark')
 if(mark&&mark.animate)mark.addEventListener('pointerenter',()=>{
  if(mark.getAnimations({subtree:true}).length)return
  const lift=[-7,5,-4,8,-8,4,-6,6]
  many('.wordmark span').forEach((c,i)=>{
   const x=(i-3.5)*2.7, y=lift[i]
   c.animate([
    {transform:'none',textShadow:'none'},
    {transform:'translate('+x+'px,'+y+'px) rotate('+(y*.9)+'deg)',textShadow:'1px 0 #a84355,-1px 0 #a7c7df',offset:.28},
    {transform:'translate('+(-x*.16)+'px,'+(-y*.22)+'px)',textShadow:'none',offset:.67},
    {transform:'none',textShadow:'none'}
   ],{duration:510,delay:i*17,easing:'ease-out'})
  })
 })
 const ring=document.createElement('div')
 ring.className='ring';ring.setAttribute('aria-hidden','true');document.body.append(ring)
 const cards=many('.slot')
 function pull(x,y){
  cards.forEach(c=>{
   const r=c.getBoundingClientRect(),dx=x-r.left-r.width/2,dy=y-r.top-r.height/2
   const f=Math.max(0,1-Math.hypot(dx/r.width,dy/r.height)/.96)
   c.style.setProperty('--pull-x',dx*f*.082+'px')
   c.style.setProperty('--pull-y',dy*f*.053+'px')
  })
 }
 function clear(){
  document.body.classList.remove('pointing')
  pull(-10000,-10000)
 }
 document.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||e.target.closest('video,dialog,input,details p')||e.clientX>=document.documentElement.clientWidth)return clear()
  ring.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)'
  ring.classList.toggle('over',!!e.target.closest('a,button,summary,.wordmark'))
  document.body.classList.add('pointing')
  pull(e.clientX,e.clientY)
 })
 document.addEventListener('pointerleave',clear)
 document.addEventListener('keydown',clear)
 window.addEventListener('blur',clear)
 window.addEventListener('pagehide',clear)
})()
