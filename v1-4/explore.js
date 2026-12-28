(() => {
  if (!window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const observer = new IntersectionObserver(entries => {
    let order = 0
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue
      observer.unobserve(target)
      target.style.setProperty('--delay', Math.min(order++, 2) * 100 + 'ms')
      target.classList.add('enter-item')
    }
  })
  document.querySelectorAll('.archive .tile, .archive .role, .archive .edition').forEach(el => observer.observe(el))
})()