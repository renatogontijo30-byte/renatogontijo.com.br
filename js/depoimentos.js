// depoimentos: pontinhos no celular e áudio das noivas
(() => {
  const lista = document.getElementById('deposLista'), pontos = document.getElementById('deposPontos');
  const cards = [...lista.children];
  cards.forEach(() => pontos.appendChild(document.createElement('i')));
  const marcar = () => {
    const passo = cards[1].offsetLeft - cards[0].offsetLeft || 1;
    const n = Math.round(lista.scrollLeft / passo);
    [...pontos.children].forEach((p, i) => p.classList.toggle('on', i === n));
  };
  lista.addEventListener('scroll', marcar, { passive: true });
  marcar();

  // o print roda junto com o áudio
  const videos = [...lista.querySelectorAll('video')];
  videos.forEach(v => {
    const card = v.parentElement, b = card.querySelector('.ouvir');
    const alternar = () => {
      if (!v.paused) return v.pause();
      videos.forEach(o => o !== v && o.pause());
      const hv = document.getElementById('heroVideo');
      if (hv) hv.muted = true;
      v.play().catch(() => {});
    };
    b.addEventListener('click', alternar);
    v.addEventListener('click', alternar);
    v.addEventListener('play', () => b.textContent = '❚❚ Pausar');
    v.addEventListener('pause', () => b.textContent = '▶ Ouvir na voz dela');
    v.addEventListener('ended', () => v.load());
  });
  // toque no print: abre ele inteiro e grande
  const zoom = document.createElement('dialog');
  zoom.className = 'depo-zoom';
  zoom.innerHTML = '<button type="button" aria-label="Fechar">✕</button><img alt="">';
  document.body.appendChild(zoom);
  zoom.addEventListener('click', e => { if (e.target.tagName !== 'IMG') zoom.close(); });
  zoom.addEventListener('close', () => document.body.style.overflow = '');
  cards.forEach(card => {
    const img = card.querySelector('img');
    if (!img) return;
    const conferir = () => card.classList.toggle('longo', img.naturalHeight > img.naturalWidth * 1.15);
    img.complete ? conferir() : img.addEventListener('load', conferir);
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    const abrir = () => {
      zoom.querySelector('img').src = img.src;
      zoom.querySelector('img').alt = img.alt;
      zoom.showModal();
      zoom.scrollTop = 0;
      document.body.style.overflow = 'hidden';
    };
    card.addEventListener('click', abrir);
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abrir(); } });
  });
  new IntersectionObserver(([x]) => { if (!x.isIntersecting) videos.forEach(v => v.pause()); }).observe(lista);
})();
