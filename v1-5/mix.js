(() => {
 const qty = document.querySelector('#qty')
 const money = new Intl.NumberFormat('en-US')
 function render(){
   const rings = qty.valueAsNumber
   const necklaces = 100 - rings
   document.querySelector('#ring').textContent = rings
   document.querySelector('#neck').textContent = necklaces
   const cost = rings * 80000 + necklaces * 15000
   const diff = cost - 4750000
   document.querySelector('#total').textContent = '₩' + money.format(cost)
   document.querySelector('#change').textContent = (document.documentElement.lang === 'ko' ? '초기 계획 대비 ' : 'Change from plan ') + (diff > 0 ? '+' : diff < 0 ? '−' : '') + '₩' + money.format(Math.abs(diff))
   document.querySelector('#mix').style.setProperty('--p', rings + '%')
   qty.setAttribute('aria-valuetext',document.documentElement.lang === 'ko'
     ? '반지 '+rings+'개, 목걸이 '+necklaces+'개'
     : rings+' rings, '+necklaces+' necklaces')
 }
 qty.addEventListener('input',render)
 document.querySelector('#original').addEventListener('click',()=>{qty.value='50';render()})
 document.querySelector('#lang').addEventListener('click',render)
 window.addEventListener('pageshow', render)
 render()
})()
