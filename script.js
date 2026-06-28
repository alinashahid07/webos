// boot dismiss
function bootDismiss() {
  switchTo('boot', 'lockscreen')
  document.removeEventListener('keydown', bootDismiss)
  document.getElementById('boot').removeEventListener('click', bootDismiss)
}

document.addEventListener('keydown', bootDismiss)
document.getElementById('boot').addEventListener('click', bootDismiss)

// unlock
document.getElementById('unlock-btn').addEventListener('click', () => {
  // lock check later
  switchTo('lockscreen', 'desktop')
})

document.getElementById('pw').addEventListener('keydown', e => {
  if (e.key === 'Enter') switchTo('lockscreen', 'desktop')
})

document.getElementById('hint-link').addEventListener('click', e => {
  e.preventDefault()
  alert('hint: try the obvious')
})

// icon click
document.querySelectorAll('.app-icon').forEach(icon => {
  icon.addEventListener('click', () => {
    document.getElementById('win-title').textContent = icon.dataset.app
    document.getElementById('app-window').classList.remove('hidden')
  })
})

document.getElementById('win-close').addEventListener('click', () => {
  document.getElementById('app-window').classList.add('hidden')
})

// clock
function tick() {
  const now = new Date()
  const pad = n => String(n).padStart(2, '0')
  document.getElementById('clock').textContent =
    `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`
}
tick()
setInterval(tick, 1000)

function switchTo(from, to) {
  document.getElementById(from).classList.remove('active')
  document.getElementById(to).classList.add('active')
}