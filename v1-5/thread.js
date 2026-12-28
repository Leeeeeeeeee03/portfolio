(() => {
 const deck=document.querySelector('.deck')
 const slots=[...deck.querySelectorAll('.slot')]
 const vertical=matchMedia('(max-width:1050px)')
 const reduced=matchMedia('(prefers-reduced-motion:reduce)')
 function select(slot){
   for(const item of slots) item.classList.toggle('current',item===slot)
   if(slot!==slots[0]) deck.classList.remove('intro-flow')
 }
 function track(){
   if(!vertical.matches || deck.contains(document.activeElement))return
   const end=scrollY+innerHeight>=document.documentElement.scrollHeight-4
   const current=end?slots.at(-1):slots.filter(s=>s.querySelector('.stage').getBoundingClientRect().top<innerHeight*.51).pop()
   select(current||slots[0])
 }
 function size(){
   slots.forEach((s,i)=>{
     if(slots[i+1]) s.style.setProperty('--thread-height',slots[i+1].offsetTop-s.offsetTop-32+'px')
     if(!vertical.matches || reduced.matches)s.classList.remove('waiting')
   })
   track()
 }
 deck.classList.add('intro-flow')
 select(slots[0])
 for(const s of slots){
   s.onpointerenter=e=>{if(e.pointerType==='mouse')select(s)}
   s.onfocusin=()=>{s.classList.remove('waiting');select(s)}
 }
 if(vertical.matches&&!reduced.matches&&'IntersectionObserver' in window){
   const io=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
     if(isIntersecting){target.classList.remove('waiting');io.unobserve(target)}
   }),{rootMargin:'120px'})
   for(const s of slots)if(s.getBoundingClientRect().top>innerHeight){s.classList.add('waiting');io.observe(s)}
 }
 if('ResizeObserver' in window)new ResizeObserver(size).observe(deck)
 addEventListener('resize',size)
 addEventListener('scroll',track,{passive:true})
 size()
})()
