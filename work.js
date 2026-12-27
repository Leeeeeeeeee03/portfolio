(() => {
  const rows = [...document.querySelectorAll('.work-index .entry')]
  const galleries = [
    ['images/design-cover.webp','images/a6.webp','images/a5.webp'],
    ['images/h31.webp','images/h32.webp','images/h33.webp'],
    ['images/r562197.webp','images/r485983.webp'],
    ['images/experience-03.png']
  ]
  const reduce = matchMedia('(prefers-reduced-motion:reduce)')
  const fine = matchMedia('(hover:hover) and (pointer:fine) and (min-width:761px)')
  const shot = document.createElement('div')
  shot.className = 'work-shot'
  shot.setAttribute('aria-hidden','true')
  document.body.append(shot)
  let active, timer, frame, going = false, index = 0
  let x = 0, y = 0, targetX = 0, targetY = 0, tilt = 0
  const clamp = (v,min,max) => Math.max(min,Math.min(max,v))
  function follow(){
    const speed = targetX-x
    x += speed*.14
    y += (targetY-y)*.14
    tilt += (clamp(speed*.04,-5,5)-tilt)*.13
    shot.style.transform = 'translate3d('+x+'px,'+y+'px,0) rotate('+(-4+tilt)+'deg)'
    frame = Math.abs(speed)+Math.abs(targetY-y)+Math.abs(tilt)>.15 ? requestAnimationFrame(follow) : 0
  }
  function aim(e){
    const rect = active.getBoundingClientRect()
    const w = shot.offsetWidth, h = shot.offsetHeight
    // Keep the active row legible by placing its preview in the adjacent space.
    const below = innerHeight-rect.bottom >= rect.top-64
    targetX = clamp(e.clientX-w*.42,22,innerWidth-w-22)
    targetY = clamp((below ? rect.bottom+14 : rect.top-h-14)+(e.clientY-rect.top-rect.height/2)*.18,70,innerHeight-h-15)
    if(!frame) frame=requestAnimationFrame(follow)
  }
  function stop(){
    clearInterval(timer)
    cancelAnimationFrame(frame)
    frame=0
    active?.classList.remove('active')
    active=null
    shot.classList.remove('on')
  }
  function preview(row,i,e){
    if(going||reduce.matches||!fine.matches||e.pointerType==='touch'||active===row)return
    const first = !active
    stop()
    active=row
    row.classList.add('active')
    const images=galleries[i].map(src=>{const im=new Image();im.src=src;im.alt='';return im})
    shot.replaceChildren(...images)
    index=0
    images[0].className='shown'
    aim(e)
    if(first){x=targetX;y=targetY+15}
    shot.classList.add('on')
    if(images.length>1)timer=setInterval(()=>{
      const next=(index+1)%images.length
      if(!images[next].naturalWidth)return
      images[index].classList.remove('shown')
      images[next].classList.add('shown')
      index=next
    },2600)
  }
  function reset(){
    stop()
    going=false
    shot.getAnimations().forEach(a=>a.cancel())
    shot.className='work-shot'
    shot.replaceChildren()
  }
  rows.forEach((row,i)=>{
    row.addEventListener('pointerenter',e=>preview(row,i,e))
    row.addEventListener('pointermove',e=>{
      if(going)return
      if(row===active) aim(e)
      else preview(row,i,e)
    })
    row.addEventListener('pointerleave',()=>{if(!going&&row===active)stop()})
    row.addEventListener('click',e=>{
      if(e.defaultPrevented||e.ctrlKey||e.shiftKey||e.metaKey||e.altKey||e.button!==0||reduce.matches||!fine.matches||e.detail===0||row!==active||!shot.animate)return
      const img=shot.children[index]
      if(!img?.naturalWidth)return
      e.preventDefault()
      if(going)return
      going=true
      clearInterval(timer)
      cancelAnimationFrame(frame)
      const dest=row.href
      shot.classList.add('opening')
      shot.replaceChildren(img)
      const scale=Math.max(innerWidth/shot.offsetWidth,innerHeight/shot.offsetHeight)*1.04
      const end='translate('+((innerWidth-shot.offsetWidth)/2)+'px,'+((innerHeight-shot.offsetHeight)/2)+'px) scale('+scale+')'
      const animation=shot.animate([{transform:shot.style.transform||'none',opacity:1},{transform:end,opacity:1,filter:'brightness(.42)'}],{duration:510,easing:'cubic-bezier(.65,0,.25,1)',fill:'forwards'})
      animation.onfinish=()=>location.assign(dest)
    })
  })
  addEventListener('pageshow',reset)
  addEventListener('pagehide',reset)
  for(const event of ['resize','blur','keydown'])addEventListener(event,()=>{if(!going)stop()})
  reduce.addEventListener('change',reset)
})()


