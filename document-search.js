(() => {
  const panel = document.querySelector('.doc-finder'), input = document.getElementById('doc-query');
  const list = document.getElementById('doc-matches'), status = document.getElementById('doc-status');
  if (!panel || !input || !list || !status) return;
  const norm = s => s.trim().toLocaleLowerCase('ru').replace(/ё/g, 'е').replace(/\s+/g,' ');
  const seen = new Set(), entries = [];
  for (const a of document.querySelectorAll('.doc-original a[data-doc-format]')) {
    const title = a.textContent.trim().replace(/\s+/g,' '), href = a.href;
    if (!title || !/^https:\/\/kmti\.ru\//.test(href) || seen.has(href)) continue;
    seen.add(href);
    entries.push({href,title,key:norm(title)});
  }
  if (!entries.length) return;
  panel.hidden = false;
  function show() {
    const words = norm(input.value).split(' ').filter(Boolean);
    list.replaceChildren();
    if (!words.length) {status.textContent = '';return;}
    const hits = entries.filter(x => words.every(w => x.key.includes(w)));
    status.textContent = hits.length === 0 ? 'Ничего не найдено. Попробуйте другое слово.' : 'Найдено: ' + hits.length;
    for (const hit of hits) {
      const row = document.createElement('li'), a = document.createElement('a');
      a.href=hit.href; a.textContent=hit.title+' (PDF)';
      row.append(a); list.append(row);
    }
  }
  input.addEventListener('input',show); show();
})();