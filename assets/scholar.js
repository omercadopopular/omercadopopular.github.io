const path = location.pathname
for (const link of document.querySelectorAll('nav a')) {
  if (path.startsWith(link.pathname)) link.setAttribute('aria-current', 'page')
}
if (path === '/research/') {
  for (const list of document.querySelectorAll('main > ul > li > ul')) {
    const abstract = list.firstElementChild
    if (!abstract || abstract.textContent.length < 180 || abstract.querySelector('ul')) continue
    const disclosure = document.createElement('details')
    disclosure.innerHTML = '<summary>Abstract</summary>'
    disclosure.append(...abstract.childNodes)
    abstract.replaceChildren(disclosure)
  }
}

const normalize = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
async function archiveSearch(root) {
  const response = await fetch('/archive-index.json')
  if (!response.ok) throw Error()
  const data = await response.json()
  const entries = [...document.querySelectorAll('main a[href^="/media/archive/"]')]
  const rows = data.filter(x => x.title && x.url.split('/')[4]).map(x => {
    const item = entries.find(a => a.pathname === x.url)?.closest('li')
    let heading = item?.parentElement.previousElementSibling
    while (heading && !heading.matches("h1,h2")) heading = heading.previousElementSibling
    const lang = heading?.textContent.trim()
    const year = item?.textContent.match(/\b(?:19|20)\d{2}\b/)?.[0]
    const outlet = x.url.split('/')[3].replaceAll('-', ' ')
    return {...x, outlet, year, lang, key:normalize([x.title, x.body, outlet, year].join(' '))}
  })
  if (!rows.length) throw Error()
  root.innerHTML = '<form><input type="search" aria-label="Search full text" placeholder="Search full text"></form><small role="status"></small><ol></ol>'
  const form = root.querySelector('form')
  for (const [field, label] of [['outlet','All outlets'],['year','All years'],['lang','All languages']]) {
    const choices = [...new Set(rows.map(x=>x[field]).filter(Boolean))].sort()
    if (!choices.length || (field==='lang' && choices.some(x=>!['English','Portuguese','Spanish'].includes(x)))) continue
    const select = document.createElement('select')
    select.name = field
    select.setAttribute('aria-label', label)
    select.add(new Option(label,''))
    for (const value of choices) select.add(new Option(value,value))
    form.append(select)
  }
  const results = root.querySelector('ol')
  function update() {
    const terms = normalize(form.querySelector('input').value).trim().split(/\s+/)
    const filters = [...new FormData(form)].filter(([,v])=>v)
    const matches = rows.filter(x=>terms.every(t=>x.key.includes(t)) && filters.every(([k,v])=>x[k]===v))
    root.querySelector('small').textContent = matches.length + ' of ' + rows.length + ' articles'
    results.replaceChildren()
    if (!terms[0] && !filters.length) return
    for (const x of matches) {
      const li = document.createElement('li')
      const link = document.createElement('a')
      link.href = x.url
      link.textContent = x.title
      li.append(link)
      results.append(li)
    }
  }
  form.oninput = update
  form.onsubmit = e => e.preventDefault()
  update()
}
const archive = document.querySelector('#archive')
if (archive) archiveSearch(archive).catch(()=>archive.textContent='Browse the complete list below.')
