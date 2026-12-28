(() => {
 const chart=document.querySelector('.result')
 if (!chart || !window.IntersectionObserver || matchMedia('(prefers-reduced-motion:reduce)').matches) return
 const scores=Array.from(chart.querySelectorAll('[data-score]'))
 const observer=new IntersectionObserver(entries=>{
   if(!entries.some(entry=>entry.isIntersecting)) return
   observer.disconnect()
   const start=performance.now()
   for(const bar of chart.querySelectorAll('.track span')){
     bar.animate?.([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:900,easing:'ease-out'})
   }
   function tick(now){
     const t=Math.min(1,Math.max(0,(now-start)/900))
     for (const score of scores) score.textContent=(Number(score.dataset.score)*(1-(1-t)**3)).toFixed(1)
     if(t<1) requestAnimationFrame(tick)
   }
   requestAnimationFrame(tick)
 },{threshold:.12})
 observer.observe(chart)
})()
