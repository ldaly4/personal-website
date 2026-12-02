(() => {
  'use strict';
  const content = window.DESK_CONTENT;
  const $ = s => document.querySelector(s);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const safeURL = value => /^(https?:|mailto:|assets\/|\.\/)/i.test(value) ? esc(value) : '#';
  const art = (key, suffix = '') => window.deskArt(key).replaceAll(`texture-${key}`, `texture-${key}-${suffix}`);
  const reader = $('#reader'), book = $('#book'), left = $('#page-left'), right = $('#page-right');
  const previous = $('#reader-prev'), next = $('#reader-next'), close = $('#reader-close');
  const phone = matchMedia('(max-width: 767px)'), reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let current = null, currentId = null, index = 0, busy = false, opener = null, revision = 0;
  let toastTimer, soundOn = false, audioContext;
  $('#intro-name').textContent = content.name;
  $('.notebook-eyebrow').textContent = content.greeting;
  $('.notebook-instruction').innerHTML = content.notebookNote.map(esc).join('<br>');
  $('.click-instruction').textContent = content.instruction;
  $('#intro').textContent = content.intro;
  $('#contact-note').textContent = content.contactNote;
  $('.contact-links').innerHTML = content.contacts.map(c => `<a href="${safeURL(c.url)}"${c.example ? ' data-example="true" title="Placeholder contact — to be updated"' : ''}>${esc(c.label)}</a>`).join('');
  $('.spiral').innerHTML = '';
  $('#coffee-art').innerHTML = art('coffee', 'desk');
  content.objects.forEach(o => {
    if (o.art === 'sticky') {
      $('#sticky-slot').innerHTML = `<button class="sticky-button" type="button" data-id="${esc(o.id)}" aria-label="View the ${esc(o.label)} book">${esc(o.label)} <span>turn to these pages ↗</span></button>`;
      return;
    }
    const p = o.position;
    $('#objects').insertAdjacentHTML('beforeend', `<button class="desk-object" data-id="${esc(o.id)}" type="button" style="--x:${Number(p.x)}%;--y:${Number(p.y)}%;--w:${Number(p.width)}%;--rot:${Number(p.rotation)}deg" aria-label="View the ${esc(o.label)} book">${o.note ? `<span class="object-note" aria-hidden="true">${esc(o.note)}</span>` : ''}<span class="object-art">${art(o.art, 'desk')}</span><span class="tape">${esc(o.label)}</span><span class="object-status">${o.book ? 'Read these pages ↗' : 'Preview pages ↗'}</span></button>`);
  });
  function toast(message) {
    $('#toast').textContent = message;
    $('#toast').classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => $('#toast').classList.remove('visible'), 3500);
  }
  $('#site').addEventListener('click', e => {
    const example = e.target.closest('[data-example]');
    if (example) { e.preventDefault(); toast('These are placeholder contact links. Lucy’s real details will go here.'); return; }
    const object = e.target.closest('[data-id]');
    if (!object) return;
    const item = content.objects.find(o => o.id === object.dataset.id);
    if (hashId() === item.id) return;
    history.pushState({ fromDesk: true }, '', `#${item.id}`);
    sync();
  });
  function pageSound() {
    if (!soundOn) return;
    try {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) return;
      audioContext ||= new Audio();
      audioContext.resume();
      const a = audioContext, length = .22, buffer = a.createBuffer(1, Math.floor(a.sampleRate * length), a.sampleRate);
      const samples = buffer.getChannelData(0);
      for (let n = 0; n < samples.length; n++) samples[n] = (Math.random() * 2 - 1) * (1 - n / samples.length);
      const noise = a.createBufferSource(), filter = a.createBiquadFilter(), gain = a.createGain();
      noise.buffer = buffer; filter.type = 'bandpass'; filter.frequency.value = 1600;
      gain.gain.setValueAtTime(.035, a.currentTime); gain.gain.exponentialRampToValueAtTime(.001, a.currentTime + length);
      noise.connect(filter).connect(gain).connect(a.destination); noise.start();
    } catch { /* Sound is optional; navigation always works. */ }
  }
  document.querySelectorAll('.sound-toggle').forEach(button => button.addEventListener('click', () => {
    soundOn = !soundOn;
    document.querySelectorAll('.sound-toggle').forEach(b => {
      b.setAttribute('aria-pressed', String(soundOn));
      b.setAttribute('aria-label', `Turn sound effects ${soundOn ? 'off' : 'on'}`);
      b.querySelector('.sound-label').textContent = `Sound ${soundOn ? 'on' : 'off'}`;
    });
    pageSound();
  }));
  function hashId() {
    try { return decodeURIComponent(location.hash.slice(1)); } catch { return ''; }
  }
  function corner(dir) {
    return `<button type="button" class="corner corner-${dir > 0 ? 'next' : 'prev'}" data-turn="${dir}" aria-label="Turn to ${dir > 0 ? 'next' : 'previous'} page"><span aria-hidden="true">${dir > 0 ? '↗' : '↖'}</span></button>`;
  }
  function picture(p, suffix) {
    const visual = p.image ? `<img src="${safeURL(p.image)}" alt="${esc(p.alt)}" loading="lazy" decoding="async">` : art(p.illustration, suffix);
    return `<figure class="photo-mount"><div class="book-art" style="--tint:${esc(p.tint)}">${visual}</div><figcaption class="art-caption">${esc(p.caption)}</figcaption></figure><p class="book-note">${esc(p.note)}</p><span class="book-sticker">${esc(p.sticker)}</span>`;
  }
  function words(p) {
    return `<p class="kicker">${esc(p.kicker)}</p><h3>${esc(p.title)}</h3>${p.paragraphs.map(t => `<p class="body-copy">${esc(t)}</p>`).join('')}${(p.links || []).map(l => `<a href="${safeURL(l.url)}">${esc(l.label)} ↗</a>`).join('')}<span class="placeholder-stamp">A scrapbook sketch · placeholder content</span>`;
  }
  function findBook(id) {
    if (content.books[id]) return content.books[id];
    const item = content.objects.find(o => o.id === id);
    if (!item) return null;
    return {title: item.label, spreads: [{...content.comingSoon, title: item.label, illustration: item.art === 'sticky' ? 'sketch' : item.art, tint: '#dce2cf'}]};
  }
  // Desktop uses 5 spreads. Phones show their 10 individual pages in sequence.
  const length = () => current.spreads.length * (phone.matches ? 2 : 1);
  function leftHTML(n, suffix) {
    return `<div class="sheet-inner art-inner">${picture(current.spreads[n], suffix)}</div>${n > 0 ? corner(-1) : ''}<span class="page-number">${n * 2 + 1}</span>`;
  }
  function rightHTML(n) {
    return `<div class="sheet-inner text-inner">${words(current.spreads[n])}</div>${n < current.spreads.length - 1 ? corner(1) : ''}<span class="page-number">${n * 2 + 2}</span>`;
  }
  function singleHTML(n, suffix) {
    const p = current.spreads[Math.floor(n / 2)];
    return `<div class="sheet-inner ${n % 2 ? 'text-inner' : 'single-inner'}">${n % 2 ? words(p) : `<p class="kicker">${esc(p.kicker)}</p>${picture(p, suffix)}`}</div>${n > 0 ? corner(-1) : ''}${n < length() - 1 ? corner(1) : ''}<span class="page-number">${n + 1}</span>`;
  }
  function render() {
    if (!current) return;
    const suffix = `page-${revision++}`;
    left.innerHTML = phone.matches ? '' : leftHTML(index, `${suffix}-left`);
    right.innerHTML = phone.matches ? singleHTML(index, `${suffix}-single`) : rightHTML(index);
    previous.classList.toggle('is-hidden', index === 0); previous.disabled = index === 0;
    next.classList.toggle('is-hidden', index === length() - 1); next.disabled = index === length() - 1;
    $('#reader-count').textContent = `Page ${index + 1} of ${length()}`;
  }
  const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
  function leaf(classes, front, back = '') {
    const el = document.createElement('div'); el.className = `leaf ${classes}`; el.setAttribute('aria-hidden', 'true'); el.inert = true;
    el.innerHTML = `<div class="sheet face face-front">${front}</div><div class="sheet face face-back">${back}</div>`;
    book.append(el); return el;
  }
  async function turn(dir) {
    if (!current || busy) return;
    const target = index + dir;
    if (target < 0 || target >= length()) return;
    busy = true; pageSound();
    const focusedCorner = document.activeElement?.classList.contains('corner');
    const focusedArrow = document.activeElement === next || document.activeElement === previous;
    const oldLeft = left.innerHTML, oldRight = right.innerHTML;
    index = target; render();
    let turning;
    if (phone.matches) turning = leaf(dir > 0 ? 'anim-next-single' : 'anim-prev-single', dir > 0 ? oldRight : right.innerHTML);
    else if (dir > 0) { turning = leaf('anim-next', oldRight, left.innerHTML); left.innerHTML = oldLeft; }
    else { turning = leaf('is-prev anim-prev', oldLeft, right.innerHTML); right.innerHTML = oldRight; }
    turning.querySelector('.corner')?.classList.add('is-peeling');
    await pause(reduced.matches ? 160 : 680);
    turning.remove(); render(); busy = false;
    if (focusedCorner) (book.querySelector(`[data-turn="${dir}"]`) || book.querySelector('.corner') || close).focus({preventScroll:true});
    else if (focusedArrow && ((dir > 0 && next.disabled) || (dir < 0 && previous.disabled))) (dir > 0 ? previous : next).focus();
    sync();
  }
  function openBook(id) {
    currentId = id; current = findBook(id); index = 0;
    opener = document.querySelector(`[data-id="${id}"]`);
    document.querySelectorAll('[data-id]').forEach(button => {
      const active = button.dataset.id === id;
      button.classList.toggle('selected', active);
      button.setAttribute('aria-pressed', String(active));
    });
    $('#reader-title').textContent = current.title;
    reader.hidden = false;
    $('#notebook').classList.add('showing-story');
    $('#notebook').setAttribute('aria-labelledby', 'reader-title');
    document.querySelectorAll('.notebook-page').forEach(page => {page.hidden = true;});
    render();
    if (!reduced.matches) book.animate([{opacity:.2},{opacity:1}], {duration:250});
    if (phone.matches) $('#notebook').scrollIntoView({behavior:reduced.matches ? 'instant' : 'smooth',block:'start'});
  }
  function closeBook() {
    reader.hidden = true; current = null; currentId = null; index = 0;
    book.querySelectorAll('.leaf').forEach(el => el.remove());
    $('#notebook').classList.remove('showing-story');
    $('#notebook').setAttribute('aria-labelledby', 'intro-name');
    document.querySelectorAll('.notebook-page').forEach(page => {page.hidden = false;});
    document.querySelectorAll('[data-id]').forEach(button => {button.classList.remove('selected');button.setAttribute('aria-pressed','false');});
    opener?.focus({preventScroll:true});
    left.innerHTML = ''; right.innerHTML = '';
  }
  function sync() {
    if (busy) return;
    const id = hashId(), target = findBook(id);
    if (target && currentId === id) return;
    if (target) openBook(id);
    else if (current) closeBook();
  }
  function requestClose() {
    if (!current) return;
    history.pushState(null, '', location.pathname + location.search);
    sync();
  }
  window.addEventListener('hashchange', sync);
  window.addEventListener('popstate', sync);
  close.addEventListener('click', requestClose);
  reader.addEventListener('click', e => {
    const turnButton = e.target.closest('[data-turn]');
    if (turnButton && !turnButton.closest('.leaf')) turn(Number(turnButton.dataset.turn));
  });
  previous.addEventListener('click', () => turn(-1)); next.addEventListener('click', () => turn(1));
  document.addEventListener('keydown', e => {
    if (!current || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'Escape') { e.preventDefault(); requestClose(); return; }
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {e.preventDefault();turn(e.key === 'ArrowRight' ? 1 : -1);}
    // The desk stays available while navigating the central notebook.
  });
  let touchStart;
  $('#reader-stage').addEventListener('touchstart', e => {
    touchStart = e.touches.length === 1 ? {x:e.touches[0].clientX,y:e.touches[0].clientY} : null;
  }, {passive:true});
  $('#reader-stage').addEventListener('touchend', e => {
    if (!touchStart || !e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - touchStart.x, dy = e.changedTouches[0].clientY - touchStart.y;
    touchStart = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) turn(dx < 0 ? 1 : -1);
  }, {passive:true});
  $('#reader-stage').addEventListener('touchcancel', () => {touchStart = null;}, {passive:true});
  phone.addEventListener('change', e => {
    if (!current) return;
    index = e.matches ? index * 2 : Math.floor(index / 2);
    render();
  });
  let wiggleIndex = 0;
  setInterval(() => {
    if (reduced.matches || document.hidden) return;
    const objects = [...document.querySelectorAll('.desk-object, .sticky-button')];
    const object = objects[wiggleIndex++ % objects.length];
    if (object.matches(':hover,:focus-visible')) return;
    object.classList.add('wiggle');setTimeout(() => object.classList.remove('wiggle'), 850);
  }, 5500);
  sync();
})();
