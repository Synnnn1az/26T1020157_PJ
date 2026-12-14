const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.remove('is-hidden');
  clearTimeout(toast.id);
  toast.id = setTimeout(() => t.classList.add('is-hidden'), 2600);
}

$('.hd__tg').onclick = () => $('.hd__menu').classList.toggle('is-open');
$$('.hd__menu a').forEach(a => a.onclick = () => $('.hd__menu').classList.remove('is-open'));

$$('[data-toast]').forEach(b => b.onclick = () => toast(b.dataset.toast));
$$('[data-group]').forEach(g => {
  const pills = $$('.pill', g), items = $$('[data-cat]', g), cnt = $('[data-count]', g);
  pills.forEach(p => p.onclick = () => {
    let n = 0;
    pills.forEach(x => x.classList.toggle('is-on', x === p));
    items.forEach(i => {
      const ok = p.dataset.f === 'all' || i.dataset.cat === p.dataset.f;
      i.classList.toggle('is-hidden', !ok);
      if (ok) n++;
    });
    cnt.textContent = 'Hiển thị ' + n + ' ' + cnt.dataset.unit;
  });
});

const spy = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  $$('.hd__lnk').forEach(a => a.classList.toggle('is-on', a.getAttribute('href') === '#' + e.target.id));
}), { rootMargin: '-40% 0px -55% 0px' });
$$('section[id]').forEach(s => spy.observe(s));

$('#review-form').onsubmit = e => {
  e.preventDefault();
  e.target.reset();
  toast('Cảm ơn bạn đã chia sẻ cảm nhận về Huế!');
};
