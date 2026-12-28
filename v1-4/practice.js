(() => {
  const tile = document.querySelector('.preview')
  if (tile) {
    const clip = tile.querySelector('video')
    function start() {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
      clip.play().catch(() => clip.classList.remove('playing'))
    }
    function stop() {
      clip.pause()
      clip.classList.remove('playing')
      if (clip.readyState) clip.currentTime = 0
    }
    clip.onplaying = () => clip.classList.add('playing')
    tile.onpointerenter = e => { if (e.pointerType === 'mouse') start() }
    tile.onpointerleave = stop
    tile.onfocus = () => { if (tile.matches(':focus-visible')) start() }
    tile.onblur = stop
    tile.onkeydown = e => { if (e.key === 'Escape') stop() }
    window.addEventListener('pagehide', stop)
  }
  const film = document.querySelector('.runway')
  document.querySelectorAll('.chapters button').forEach(button => {
    button.onclick = () => {
      film.currentTime = Number(button.dataset.time)
      film.play().catch(() => film.focus())
      film.scrollIntoView({block:'center'})
    }
  })
})()
