(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const config = window.GIFT_CONFIG || {};
  const demo = config.demoMode === true;
  const ids = new Set();
  const medals = (Array.isArray(window.MEDALS) ? window.MEDALS : []).filter(m => {
    if (!m || typeof m.id !== 'string' || !m.id.trim() || ids.has(m.id) || !m.title) return false;
    ids.add(m.id);
    return demo || (String(m.author || '').trim() && String(m.message || '').trim());
  });
  const validIds = new Set(medals.map(m => m.id));
  const storageKey = 'medal-gift:' + (config.collectionId || 'default') + (demo ? ':demo' : ':live');
  const opened = new Set();
  let persistent = true;
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (Array.isArray(saved)) saved.forEach(id => { if (validIds.has(id)) opened.add(id); });
  } catch (_) { persistent = false; }
  const grid = $('medal-grid'), dialog = $('medal-dialog'), resetDialog = $('reset-dialog');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const buttons = new Map();
  let active = -1, returnFocus = null;
  const num = n => String(n).padStart(2, '0');
  const element = (tag, cls, value) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (value !== undefined) node.textContent = value;
    return node;
  };
  const fallback = './assets/medals/cover.svg';
  function setImage(img, path) {
    img.onerror = () => { img.onerror = null; img.src = fallback; };
    img.src = path || fallback;
  }

  // Featured artwork is taken from existing records; no edits to medals.js.
  // Match by title first, then by the known IDs from the current collection.
  function featuredMedals() {
    const selected = new Set();
    function pick(pattern, id) {
      const m = medals.find(m => !selected.has(m.id) && pattern.test(m.title)) ||
        medals.find(m => !selected.has(m.id) && m.id === id) ||
        medals.find(m => !selected.has(m.id) && m.image);
      if (m) selected.add(m.id);
      return m;
    }
    const center = pick(/королева\s+километров/i, 'medal2');
    const left = pick(/заряжать\s+энергией/i, 'medal1');
    const right = pick(/идеально\s+с\s+первой\s+попытки|эталон\s+безупречности/i, 'medal19');
    [['hero-center',center],['hero-left',left],['hero-right',right]].forEach(([id,m]) => {
      if (!m || !m.image) return;
      const target = $(id);
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        try {
          // Remove the nearly white connected backdrop at display resolution.
          // Original files and gallery renders remain untouched.
          const canvas = document.createElement('canvas');
          const scale = Math.min(1, 720 / Math.max(img.naturalWidth,img.naturalHeight));
          canvas.width = Math.max(1,Math.round(img.naturalWidth*scale));
          canvas.height = Math.max(1,Math.round(img.naturalHeight*scale));
          const ctx = canvas.getContext('2d',{willReadFrequently:true});
          if (!ctx) throw new Error('Canvas unavailable');
          const w=canvas.width,h=canvas.height,n=w*h;
          ctx.drawImage(img,0,0,w,h);
          const data=ctx.getImageData(0,0,w,h), p=data.data;
          const seen=new Uint8Array(n), queue=new Int32Array(n);
          function pale(i) {
            const k=i*4, lo=Math.min(p[k],p[k+1],p[k+2]), hi=Math.max(p[k],p[k+1],p[k+2]);
            return p[k+3]===0 || (lo>=219 && hi-lo<=24);
          }
          function flood(seed, exterior) {
            if(seen[seed] || !pale(seed)) return;
            let head=0,tail=0,white=0;
            function add(i){if(!seen[i]&&pale(i)){seen[i]=1;queue[tail++]=i;}}
            add(seed);
            while(head<tail){
              const i=queue[head++],k=i*4,x=i%w;
              if(Math.min(p[k],p[k+1],p[k+2])>=245) white++;
              if(x>0)add(i-1);if(x<w-1)add(i+1);if(i>=w)add(i-w);if(i<n-w)add(i+w);
            }
            // Large enclosed white spaces (e.g. between a runner's arms/legs)
            // are cut out as well; tiny specular highlights are retained.
            if(!exterior && (tail<n*.0025 || white<tail*.65))return;
            for(let q=0;q<tail;q++){
              const k=queue[q]*4, lo=Math.min(p[k],p[k+1],p[k+2]);
              if(lo>=245){p[k+3]=0;continue;}
              // Preserve a faint neutral shadow rather than a white rectangle.
              p[k+3]=Math.round(p[k+3]*(245-lo)/145);p[k]=p[k+1]=p[k+2]=40;
            }
          }
          for(let x=0;x<w;x++){flood(x,true);flood((h-1)*w+x,true);}
          for(let y=0;y<h;y++){flood(y*w,true);flood(y*w+w-1,true);}
          for(let i=0;i<n;i++) if(!seen[i]&&pale(i)) flood(i,false);
          ctx.putImageData(data,0,0);
          target.src=canvas.toDataURL('image/png');
        } catch (_) {
          target.classList.add('hero-blend-fallback');
          target.src=m.image;
        }
        target.hidden=false;
      };
      img.onerror=()=>{target.hidden=true;};
      img.src=m.image;
    });
  }
  // Small, finite celebration when the shared greeting enters the viewport.
  let celebrated=false;
  function celebrateFinale() {
    if (celebrated || motion.matches || $('finale').hidden) return;
    celebrated=true;
    const layer=element('div','finale-celebration');layer.setAttribute('aria-hidden','true');
    const colors=['#d71971','#3979f5','#ffd65d','#a1d860','#9576ed'];
    for(let i=0;i<26;i++){
      const bit=element('span','celebration-bit',i%3===0?'✦':i%3===1?'✧':'');
      bit.style.setProperty('--x',(5+(i*37)%91)+'%');
      bit.style.setProperty('--drift',((i*29)%150-75)+'px');
      bit.style.setProperty('--delay',(i%8)*.075+'s');
      bit.style.setProperty('--color',colors[i%colors.length]);
      layer.append(bit);
    }
    $('finale').append(layer);
    setTimeout(()=>layer.remove(),2800);
  }

  function save() {
    try { localStorage.setItem(storageKey, JSON.stringify([...opened])); persistent = true; }
    catch (_) { persistent = false; }
  }
  function renderCards() {
    if (!medals.length) {
      grid.append(element('p', 'empty-state', 'Коллекция ещё наполняется. Здесь появятся персональные награды.'));
      return;
    }
    const frag = document.createDocumentFragment();
    medals.forEach((m, i) => {
      const btn = element('button', 'medal-card'); btn.type = 'button';
      const art = element('div','card-art');
      if (m.whiteBackground) art.classList.add('white-medal-art');
      const img = element('img','card-image'); img.alt = ''; img.loading = 'lazy'; img.decoding = 'async'; img.width = 400; img.height = 530; setImage(img,m.image);
      const index = element('span','card-index', '№ ' + num(i+1));
      const status = element('span','card-status','Новая');
      art.append(img,index,status);
      const copy = element('div','card-copy');
      const title = element('h3','card-title',m.title);
      const meta = element('div','card-meta');
      const label = element('span','',m.author ? (m.authorFrom ? 'От ' + m.authorFrom : m.author) : 'Открыть поздравление');
      const arrow = element('span','card-arrow','↗'); arrow.setAttribute('aria-hidden','true');
      meta.append(label,arrow); copy.append(title,meta); btn.append(art,copy);
      btn.addEventListener('click', () => openMedal(i));
      buttons.set(m.id,{btn,status}); frag.append(btn);
    });
    grid.append(frag);
  }
  // Measure the actual rendered width of each whole word; never hyphenate.
  function fitTitle(node, minSize) {
    node.style.fontSize = '';
    const width = node.clientWidth;
    const words = node.textContent.trim().split(/\s+/).filter(Boolean);
    if (!width || !words.length) return;
    const base = parseFloat(getComputedStyle(node).fontSize);
    const probe = document.createElement('span');
    probe.setAttribute('aria-hidden','true');
    probe.style.cssText = 'position:fixed;left:0;top:0;visibility:hidden;pointer-events:none;display:inline-block;width:max-content;max-width:none;white-space:nowrap;font:inherit;letter-spacing:inherit;';
    node.append(probe);
    function longestAt(size) {
      probe.style.fontSize = size + 'px';
      let longest = 0;
      for (const word of words) {
        probe.textContent = word;
        longest = Math.max(longest, probe.getBoundingClientRect().width);
      }
      return longest;
    }
    let size = base;
    if (longestAt(size) > width - 2) {
      size = Math.min(base, Math.floor(base * (width - 2) / longestAt(base)));
      size = Math.max(1, size);
      while (size > 1 && longestAt(size) > width - 2) size--;
      node.style.fontSize = size + 'px';
    }
    probe.remove();
  }
  function fitTitles() {
    grid.querySelectorAll('.card-title').forEach(node => fitTitle(node,14));
    if (dialog.open) fitTitle($('dialog-title'),18);
  }
  let finaleVisible = false;
  function syncFinaleButton() {
    const complete = medals.length > 0 && opened.size === medals.length;
    $('finale-float').hidden = !complete || dialog.open || resetDialog.open || finaleVisible;
  }
  function update() {
    const count = opened.size, total = medals.length, complete = total > 0 && count === total;
    $('opened-count').textContent = num(count);
    $('total-count').textContent = num(total);
    $('collection-progress').max = total || 1;
    $('collection-progress').value = count;
    $('progress-message').textContent = (!persistent ? 'Прогресс хранится только в этом сеансе. ' : '') + (complete ? 'Все медали открыты! Вас ждёт общее поздравление от команды Мерида.'  : total ? `Ещё ${total-count} медалей ждут Вас.` : 'Коллекция готовится.');
    $('catalog-label').textContent = `Ваша коллекция · ${total}`;
    $('next-unread').disabled = !total;
    $('next-unread').textContent = complete ? 'Общее поздравление команды Мерида ↘' : 'Открыть следующую →';
    $('reset-progress').disabled = count === 0;
    $('finale').hidden = !complete;
    $('finale-locked').hidden = complete || !total;
    $('finale-hint').hidden = complete || !total;
    $('progress-finale').hidden = !complete;
    $('dialog-complete').hidden = !complete;
    document.body.classList.toggle('collection-complete', complete);
    if (!complete) { finaleVisible = false; celebrated = false; }
    syncFinaleButton();
    medals.forEach(m => {
      const entry = buttons.get(m.id); if (!entry) return;
      const read = opened.has(m.id);
      entry.btn.classList.toggle('is-opened', read);
      entry.status.textContent = read ? '✓ Открыта' : 'Новая';
      entry.btn.setAttribute('aria-label',m.title + (read ? ', уже открыта' : ', новая'));
    });
    if (dialog.open && active >= 0) updateNav();
  }
  function updateNav() {
    $('prev-medal').disabled = active <= 0;
    $('next-medal').disabled = active >= medals.length-1;
    $('dialog-position').textContent = num(active+1) + ' / ' + num(medals.length);
    $('finish-collection').hidden = !(medals.length && opened.size === medals.length);
  }
  function openMedal(i) {
    if (i < 0 || i >= medals.length) return;
    if (!dialog.open) { returnFocus = document.activeElement; dialog.showModal(); document.body.classList.add('modal-open'); }
    active = i;
    const m = medals[i];
    $('dialog-index').textContent = 'Медаль № ' + num(i+1);
    $('dialog-title').textContent = m.title;
    $('dialog-material').textContent = m.material || '';
    setImage($('dialog-image'), m.image); $('dialog-image').alt = 'Медаль: ' + m.title;
    const msg = $('dialog-message'); msg.replaceChildren();
    const message = String(m.message || '').trim();
    if (message) message.split(/\n\s*\n/).forEach(p => msg.append(element('p','',p)));
    $('dialog-placeholder').hidden = Boolean(message);
    $('dialog-author').hidden = !m.author;
    $('dialog-name').textContent = m.author || '';
    const photo = $('dialog-photo'); photo.hidden = true; photo.removeAttribute('src'); photo.alt = m.author ? 'Фото: ' + m.author : '';
    if (m.photo && m.author) { photo.onload = () => {photo.hidden = false;}; photo.onerror = () => {photo.hidden = true;}; photo.src = m.photo; }
    if (!opened.has(m.id)) { opened.add(m.id); save(); }
    update(); updateNav();
    const art = dialog.querySelector('.dialog-art'); art.classList.toggle('white-medal-art', Boolean(m.whiteBackground)); art.classList.remove('reveal');
    if (!motion.matches) { void art.offsetWidth; art.classList.add('reveal'); }
    fitTitle($('dialog-title'),18);
    dialog.scrollTop = 0;
    $('dialog-close').focus({preventScroll:true});
  }
  function goFinale() {
    if ($('finale').hidden) return;
    if (dialog.open) { returnFocus = null; dialog.close(); }
    $('finale-title').focus({preventScroll:true});
    $('finale').scrollIntoView({behavior:motion.matches?'auto':'smooth',block:'start'});
    if (!('IntersectionObserver' in window)) celebrateFinale();
  }
  function onClose(d) { d.addEventListener('click', e => { if (e.target === d) { const r = d.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close(); } }); }
  onClose(dialog); onClose(resetDialog);
  dialog.addEventListener('close', () => { document.body.classList.remove('modal-open'); if (returnFocus && returnFocus.isConnected) returnFocus.focus({preventScroll:true}); returnFocus = null; syncFinaleButton(); });
  $('dialog-close').addEventListener('click', () => dialog.close());
  $('prev-medal').addEventListener('click', () => openMedal(active-1));
  $('next-medal').addEventListener('click', () => openMedal(active+1));
  $('finish-collection').addEventListener('click',goFinale);
  ['dialog-finale','progress-finale','floating-finale'].forEach(id => $(id).addEventListener('click',goFinale));
  dialog.addEventListener('keydown', e => { if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return; if (e.key === 'ArrowLeft' && active > 0) {e.preventDefault();openMedal(active-1);} if (e.key === 'ArrowRight' && active < medals.length-1) {e.preventDefault();openMedal(active+1);} });
  $('next-unread').addEventListener('click', () => { const i = medals.findIndex(m => !opened.has(m.id)); if (i >= 0) openMedal(i); else goFinale(); });
  $('reset-progress').addEventListener('click', () => { resetDialog.showModal(); document.body.classList.add('modal-open'); syncFinaleButton(); });
  resetDialog.addEventListener('close', () => { document.body.classList.remove('modal-open'); if ($('reset-progress').disabled) $('next-unread').focus({preventScroll:true}); else $('reset-progress').focus({preventScroll:true}); syncFinaleButton(); });
  $('cancel-reset').addEventListener('click', () => resetDialog.close());
  $('confirm-reset').addEventListener('click', () => { opened.clear(); save(); update(); resetDialog.close(); });
  $('demo-notice').hidden = !demo;
  $('footer-year').textContent = config.year || new Date().getFullYear();
  featuredMedals(); renderCards(); update(); fitTitles();
  window.addEventListener('resize',fitTitles);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitTitles);
  if ('IntersectionObserver' in window) {
    const finaleObserver = new IntersectionObserver(entries => {
      finaleVisible = entries[0].isIntersecting;
      if (finaleVisible) celebrateFinale();
      syncFinaleButton();
    },{threshold:0});
    finaleObserver.observe($('finale'));
  }
  if ('IntersectionObserver' in window && !motion.matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);} }),{threshold:.1});
    grid.querySelectorAll('.medal-card').forEach(card => {card.classList.add('js-reveal');observer.observe(card);card.addEventListener('focus',()=>card.classList.add('visible'));});
  }
})();
