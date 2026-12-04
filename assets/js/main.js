// Mobile menu toggle and active-section highlighting.
(() => {
  const nav = document.querySelector('.nav');
  const toggle = nav.querySelector('.nav__toggle');
  const links = [...nav.querySelectorAll('.nav__links a')];

  const setOpen = (open) => {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };

  toggle.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
  links.forEach((a) => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });

  if (!('IntersectionObserver' in window)) return;

  const byId = new Map(links.map((a) => [a.hash.slice(1), a]));
  const sections = [...byId.keys()].map((id) => document.getElementById(id)).filter(Boolean);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((a) => a.removeAttribute('aria-current'));
      byId.get(entry.target.id)?.setAttribute('aria-current', 'true');
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach((s) => observer.observe(s));
})();

// Live countdowns for the Important Dates timeline.
// Each <li data-at="ISO time" data-kind="open|deadline|event" [data-end]> gets a live status line,
// and the next opening or deadline is featured in the [data-countdown] card.
(() => {
  const items = [...document.querySelectorAll('.timeline li[data-at]')].map((li) => ({
    li,
    at: Date.parse(li.dataset.at),
    end: li.dataset.end ? Date.parse(li.dataset.end) : null,
    kind: li.dataset.kind,
    name: li.querySelector('.timeline__what').textContent,
    date: li.querySelector('.timeline__when').textContent,
  })).filter((it) => !Number.isNaN(it.at));
  if (!items.length) return;

  const card = document.querySelector('[data-countdown]');
  const DAY = 86400000;
  const pad = (n) => String(n).padStart(2, '0');
  const split = (ms) => {
    const s = Math.max(0, Math.floor(ms / 1000));
    return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
  };
  const localTime = new Intl.DateTimeFormat(undefined, {
    weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZoneName: 'short',
  });

  items.forEach((it) => {
    it.left = document.createElement('span');
    it.left.className = 'timeline__left';
    it.left.setAttribute('aria-hidden', 'true');
    it.li.append(it.left);
  });

  const rowText = (it, ms) => {
    if (ms <= 0) {
      if (it.kind === 'event' && it.end && Date.now() < it.end) return 'Happening now';
      return { open: 'Opened', deadline: 'Closed', event: 'Done' }[it.kind];
    }
    if (it.kind === 'event') {
      const days = Math.ceil(ms / DAY);
      return days === 1 ? 'Tomorrow' : `In ${days} days`;
    }
    const t = split(ms);
    return `${it.kind === 'open' ? 'Opens' : 'Closes'} in ${t.d}d ${pad(t.h)}h ${pad(t.m)}m ${pad(t.s)}s`;
  };

  // Featured card: built once per featured item, digits patched each tick.
  let featured = null;
  const units = [['d', 'Days'], ['h', 'Hours'], ['m', 'Minutes'], ['s', 'Seconds']];

  const buildCard = (it) => {
    featured = it;
    const when = it.kind === 'deadline' ? `${it.date}, 11:59 PM AoE` : it.date;
    card.innerHTML = `
      <div class="countdown__info">
        <p class="countdown__label">${it.kind === 'open' ? 'Opening soon' : 'Next deadline'}</p>
        <p class="countdown__name"></p>
        <p class="countdown__when"></p>
      </div>
      <div class="countdown__clock" role="timer" aria-live="off">
        ${units.map(([k, label]) => `<div class="countdown__unit"><span class="countdown__num" data-unit="${k}"></span><span class="countdown__unit-label">${label}</span></div>`).join('')}
      </div>`;
    card.querySelector('.countdown__name').textContent = it.name;
    card.querySelector('.countdown__when').textContent = `${when} · ${localTime.format(new Date(it.at))} your time`;
    card.querySelector('.countdown__clock').setAttribute('aria-label', `Time until ${it.name}`);
    card.hidden = false;
  };

  const setDigits = (el, value) => {
    const prev = el.dataset.v || '';
    if (prev === value) return;
    if (prev.length !== value.length) el.textContent = '';
    [...value].forEach((ch, i) => {
      let span = el.children[i];
      if (!span) { span = document.createElement('span'); span.className = 'countdown__digit'; el.append(span); }
      if (span.textContent !== ch) {
        span.textContent = ch;
        if (prev) { span.classList.remove('is-changed'); void span.offsetWidth; span.classList.add('is-changed'); }
      }
    });
    el.dataset.v = value;
  };

  const tick = () => {
    const now = Date.now();
    const next = items.find((it) => it.kind !== 'event' && it.at > now) || null;

    items.forEach((it) => {
      const ms = it.at - now;
      it.left.textContent = rowText(it, ms);
      it.li.classList.toggle('is-past', ms <= 0);
      it.li.classList.toggle('is-next', it === next);
    });

    if (!card) return;
    if (!next) { card.hidden = true; featured = null; return; }
    if (featured !== next) buildCard(next);
    const t = split(next.at - now);
    units.forEach(([k]) => setDigits(card.querySelector(`[data-unit="${k}"]`), k === 'd' ? String(t.d) : pad(t[k])));
  };

  tick();
  const loop = () => { tick(); setTimeout(loop, 1000 - (Date.now() % 1000) + 5); };
  setTimeout(loop, 1000 - (Date.now() % 1000) + 5);
})();
