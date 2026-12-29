(() => {
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const nav = $('#nav');
  const onScroll = () => nav.classList.toggle('scrolled', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  $('#burger').addEventListener('click', () => nav.classList.toggle('menu'));
  $$('.nav ul a').forEach(a => a.addEventListener('click', () => nav.classList.remove('menu')));
  $('#y').textContent = new Date().getFullYear();

  // revelar ao rolar
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  $$('.rv').forEach(el => io.observe(el));
  // o topo aparece sempre, sem depender da rolagem
  requestAnimationFrame(() => setTimeout(() => $$('.hero .rv').forEach(e => e.classList.add('in')), 80));
  // segurança: se o observador falhar, mostra o que já está na tela
  setTimeout(() => $$('.rv:not(.in)').forEach(e => { if (e.getBoundingClientRect().top < innerHeight) e.classList.add('in'); }), 2500);

  // bastidores: prévia sem som quando aparece na tela
  const vio = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target;
    if (e.isIntersecting) { if (!v.getAttribute('src')) v.src = v.dataset.src; v.play().catch(() => {}); }
    else v.pause();
  }), { threshold: .35 });
  $$('.vert video').forEach(v => vio.observe(v));

  // abertura: vinheta, som e pausa fora da tela
  const intro = $('#intro'), hv = $('#heroVideo'), mute = $('#mute');
  const endIntro = () => intro.classList.add('off');
  intro.addEventListener('click', () => { endIntro(); $$('.hero .rv').forEach(e => e.style.transitionDelay = '0s'); });
  setTimeout(endIntro, 2900);
  // a capa fica uns segundos antes de o filme começar
  let ready = false;
  const start = () => { ready = true; syncHero(); };
  setTimeout(start, 6500);
  hv.addEventListener('playing', () => hv.classList.add('on'));
  const soundIcon = () => { mute.textContent = hv.muted ? '🔇' : '🔊'; mute.setAttribute('aria-label', hv.muted ? 'Ligar o som' : 'Desligar o som'); };
  mute.addEventListener('click', () => { hv.muted = !hv.muted; soundIcon(); start(); });
  let heroOn = true;
  const syncHero = () => { if (ready && heroOn && !$('#modal').classList.contains('open')) hv.play().catch(() => {}); else hv.pause(); };
  new IntersectionObserver(es => { heroOn = es[0].isIntersecting; syncHero(); }, { threshold: .25 }).observe($('#top'));
  new MutationObserver(syncHero).observe($('#modal'), { attributes: true, attributeFilter: ['class'] });

  // modal: filmes e fotos
  const modal = $('#modal'), mc = $('#mc'), prev = $('#mp'), next = $('#mn');
  let gallery = [], idx = 0;
  const close = () => { modal.classList.remove('open'); mc.innerHTML = ''; document.body.style.overflow = ''; };
  const open = () => { modal.classList.add('open'); document.body.style.overflow = 'hidden'; };
  const showImg = i => {
    idx = (i + gallery.length) % gallery.length;
    mc.innerHTML = '';
    const img = new Image(); img.src = gallery[idx]; img.alt = ''; mc.appendChild(img);
  };
  $$('[data-video]').forEach(el => {
    const go = () => {
      gallery = []; open();
      prev.style.display = next.style.display = 'none';
      const v = document.createElement('video');
      v.src = el.dataset.video; v.controls = true; v.autoplay = true; v.playsInline = true;
      if (el.classList.contains('vert')) v.className = 'v';
      mc.innerHTML = ''; mc.appendChild(v);
    };
    el.addEventListener('click', go);
    el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
  });
  $$('figure[data-full]').forEach(f => f.addEventListener('click', () => {
    const scope = f.closest('.story, .more, .thumbs') || document;
    gallery = $$('figure[data-full]', scope).map(x => x.dataset.full);
    prev.style.display = next.style.display = gallery.length > 1 ? '' : 'none';
    open(); showImg(gallery.indexOf(f.dataset.full));
  }));
  $('#mx').addEventListener('click', close);
  prev.addEventListener('click', e => { e.stopPropagation(); showImg(idx - 1); });
  next.addEventListener('click', e => { e.stopPropagation(); showImg(idx + 1); });
  modal.addEventListener('click', e => { if (e.target === modal || e.target === mc) close(); });
  addEventListener('keydown', e => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (gallery.length && e.key === 'ArrowRight') showImg(idx + 1);
    if (gallery.length && e.key === 'ArrowLeft') showImg(idx - 1);
  });

  // formulário -> WhatsApp com a mensagem pronta
  $('#form').addEventListener('submit', e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    if (!d.nomes.trim()) { e.target.nomes.focus(); return; }
    const data = d.data ? new Date(d.data + 'T12:00').toLocaleDateString('pt-BR') : 'a definir';
    const txt = 'Olá, Renato e Thaís! Vi o site e quero consultar nossa data.\n\n' +
      `• Casal: ${d.nomes}\n• Data: ${data}\n• Local: ${d.local || '-'}\n• Convidados: ${d.convidados || '-'}\n• Interesse: ${d.servico}` +
      (d.msg ? `\n\n${d.msg}` : '');
    window.open('https://wa.me/5537988125774?text=' + encodeURIComponent(txt), '_blank', 'noopener');
  });
})();

// no celular, os links do Instagram abrem direto o aplicativo (sem o app, abre o site)
document.addEventListener('click', e => {
  const a = e.target.closest('a[href*="instagram.com/renatogontijo_"]');
  if (!a) return;
  const ua = navigator.userAgent;
  if (/Android/i.test(ua)) {
    e.preventDefault();
    location.href = 'intent://instagram.com/_u/renatogontijo_/#Intent;package=com.instagram.android;scheme=https;S.browser_fallback_url=' + encodeURIComponent(a.href) + ';end';
  } else if (/iPhone|iPad|iPod/i.test(ua)) {
    e.preventDefault();
    location.href = 'instagram://user?username=renatogontijo_';
    // se a página continuar na frente, o aplicativo não abriu
    let saiu = false;
    const marcar = () => { saiu = true; };
    window.addEventListener('blur', marcar, { once: true });
    window.addEventListener('pagehide', marcar, { once: true });
    document.addEventListener('visibilitychange', marcar, { once: true });
    setTimeout(() => { if (!saiu && !document.hidden) location.href = a.href; }, 2500);
  }
});
