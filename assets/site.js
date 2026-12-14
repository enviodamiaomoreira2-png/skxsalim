(() => {
  const menu = document.getElementById('menu')
  const toggle = document.querySelector('.menu-button')
  const setMenu = open => {
    toggle.setAttribute('aria-expanded', String(open))
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu')
    menu.classList.toggle('open', open)
  }
  toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')))
  document.addEventListener('click', event => {
    if (!toggle.contains(event.target)) setMenu(false)
  })
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('open')) {
      setMenu(false)
      toggle.focus()
    }
  })
  const floating = document.querySelector('.float')
  const start = document.querySelector('.hero .primary')
  const quote = document.querySelector('#orcamento')
  function updateFloat() {
    const pastButton = start.getBoundingClientRect().bottom < 80
    const beforeForm = quote.getBoundingClientRect().top > window.innerHeight - 80
    floating.classList.toggle('visible', pastButton && beforeForm)
  }
  updateFloat()
  window.addEventListener('scroll', updateFloat, {passive:true})
  window.addEventListener('resize', () => { if (window.innerWidth > 900) setMenu(false); updateFloat() })
  const form = document.querySelector('form')
  form.addEventListener('submit', event => {
    event.preventDefault()
    const service = document.getElementById('tipo').value
    const area = document.getElementById('bairro').value.trim()
    const message = 'Olá, SKX! Gostaria de solicitar um orçamento de ' + service.toLowerCase() + ' de ar-condicionado no bairro ' + area + ', em Praia Grande, SP. Qual é a disponibilidade?'
    const link = new URL(form.action)
    link.searchParams.set('text', message)
    window.open(link.href, '_blank', 'noopener,noreferrer')
  })
})()
