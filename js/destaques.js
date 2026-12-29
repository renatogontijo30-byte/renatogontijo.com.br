(() => {
  const $ = s => document.querySelector(s);
  // cada destaque junta fotos que já estão no site: [pasta, título da primeira tela, subtítulo]
  const lista = [
    ['K | B', 'Kamilly & Breno', [['kamilly-making', 'MAKING OF', 'Kamilly'], ['kamilly', 'O CASAMENTO', 'Kamilly & Breno']]],
    ['A | J', 'Alexia & Jonas', [['ig-alexia', 'MAKING OF', 'Alexia']]],
    ['Y | M', 'Yasmin & Maike', [['ig-yasmin', 'WEDDING', 'Yasmin & Maike']]],
    ['S | L', 'Sthephania & Luís', [['ig-stephania', 'WEDDING', 'Sthephania & Luís']]],
    ['J | G', 'João & Gabrielle', [['ig-joao', 'WEDDING', 'João & Gabrielle']]],
    ['A | P', 'Ana & Pedro', [['ig-ana', 'WEDDING', 'Ana & Pedro']]],
    ['D | R', 'Diessica & Rodrigo', [['ig-diessica', 'WEDDING', 'Diessica & Rodrigo']]],
    ['M | A', 'Mara & Alan', [['mara', 'PRÉ-WEDDING', 'Mara & Alan']]],
    ['J | R', 'Jéssica & Roberto', [['ig-jessica', 'PRÉ-WEDDING', 'Jéssica & Roberto']]],
  ];
  const FOTOS = {"kamilly-making": ["img/kamilly-making/kamilly-01.jpg", "img/kamilly-making/kamilly-02.jpg", "img/kamilly-making/kamilly-03.jpg", "img/kamilly-making/kamilly-04.jpg", "img/kamilly-making/kamilly-05.jpg", "img/kamilly-making/kamilly-06.jpg", "img/kamilly-making/kamilly-07.jpg", "img/kamilly-making/kamilly-08.jpg"], "kamilly": ["img/kamilly/kamilly-01.jpg", "img/kamilly/kamilly-02.jpg", "img/kamilly/kamilly-03.jpg", "img/kamilly/kamilly-04.jpg", "img/kamilly/kamilly-05.jpg", "img/kamilly/kamilly-08.jpg", "img/kamilly/kamilly-09.jpg", "img/kamilly/kamilly-10.jpg"], "ig-alexia": ["img/ig-alexia/ig-alexia-01.jpg", "img/ig-alexia/ig-alexia-02.jpg", "img/ig-alexia/ig-alexia-03.jpg", "img/ig-alexia/ig-alexia-04.jpg", "img/ig-alexia/ig-alexia-05.jpg", "img/ig-alexia/ig-alexia-06.jpg", "img/ig-alexia/ig-alexia-07.jpg", "img/ig-alexia/ig-alexia-08.jpg"], "ig-yasmin": ["img/ig-yasmin/ig-yasmin-01.jpg", "img/ig-yasmin/ig-yasmin-02.jpg", "img/ig-yasmin/ig-yasmin-03.jpg", "img/ig-yasmin/ig-yasmin-04.jpg", "img/ig-yasmin/ig-yasmin-05.jpg", "img/ig-yasmin/ig-yasmin-06.jpg", "img/ig-yasmin/ig-yasmin-07.jpg", "img/ig-yasmin/ig-yasmin-08.jpg"], "ig-stephania": ["img/ig-stephania/ig-stephania-01.jpg", "img/ig-stephania/ig-stephania-02.jpg", "img/ig-stephania/ig-stephania-03.jpg", "img/ig-stephania/ig-stephania-04.jpg", "img/ig-stephania/ig-stephania-05.jpg", "img/ig-stephania/ig-stephania-06.jpg", "img/ig-stephania/ig-stephania-07.jpg", "img/ig-stephania/ig-stephania-08.jpg", "img/ig-stephania/ig-stephania-09.jpg", "img/ig-stephania/ig-stephania-10.jpg"], "ig-joao": ["img/ig-joao/ig-joao-01.jpg", "img/ig-joao/ig-joao-02.jpg", "img/ig-joao/ig-joao-03.jpg", "img/ig-joao/ig-joao-04.jpg", "img/ig-joao/ig-joao-05.jpg", "img/ig-joao/ig-joao-06.jpg", "img/ig-joao/ig-joao-07.jpg", "img/ig-joao/ig-joao-08.jpg", "img/ig-joao/ig-joao-10.jpg"], "ig-ana": ["img/ig-ana/ig-ana-01.jpg", "img/ig-ana/ig-ana-02.jpg", "img/ig-ana/ig-ana-03.jpg", "img/ig-ana/ig-ana-04.jpg", "img/ig-ana/ig-ana-05.jpg", "img/ig-ana/ig-ana-06.jpg", "img/ig-ana/ig-ana-07.jpg", "img/ig-ana/ig-ana-08.jpg", "img/ig-ana/ig-ana-09.jpg", "img/ig-ana/ig-ana-10.jpg"], "ig-diessica": ["img/ig-diessica/ig-diessica-01.jpg", "img/ig-diessica/ig-diessica-02.jpg", "img/ig-diessica/ig-diessica-03.jpg", "img/ig-diessica/ig-diessica-04.jpg", "img/ig-diessica/ig-diessica-05.jpg", "img/ig-diessica/ig-diessica-06.jpg", "img/ig-diessica/ig-diessica-07.jpg", "img/ig-diessica/ig-diessica-08.jpg"], "mara": ["img/mara/mara-01.jpg", "img/mara/mara-02.jpg", "img/mara/mara-03.jpg", "img/mara/mara-04.jpg", "img/mara/mara-05.jpg", "img/mara/mara-06.jpg", "img/mara/mara-07.jpg"], "ig-jessica": ["img/ig-jessica/ig-jessica-01.jpg", "img/ig-jessica/ig-jessica-02.jpg", "img/ig-jessica/ig-jessica-03.jpg", "img/ig-jessica/ig-jessica-04.jpg", "img/ig-jessica/ig-jessica-05.jpg", "img/ig-jessica/ig-jessica-06.jpg", "img/ig-jessica/ig-jessica-07.jpg"]};
  const fotosDa = pasta => FOTOS[pasta] || [];
  const destaques = lista.map(([sigla, nome, partes]) => ({
    sigla, nome,
    telas: partes.flatMap(([pasta, titulo, sub]) => fotosDa(pasta).map((src, i) => ({ src, titulo: i ? '' : titulo, sub: i ? '' : sub })))
  })).filter(d => d.telas.length);

  const sv = $('#sv'), img = $('#svImg'), bars = $('#svBars'), titulo = $('#svTitulo'), pausa = $('#svPausa');
  const TEMPO = 4500;
  let d = 0, t = 0, passado = 0, antes = 0, parado = false, raf = 0, voltarPara = null;

  const mostrar = () => {
    const dest = destaques[d], tela = dest.telas[t];
    img.src = tela.src;
    img.alt = dest.nome + ' — foto ' + (t + 1);
    $('#svNome').textContent = dest.sigla;
    $('#svFoto').src = dest.telas[0].src;
    titulo.innerHTML = '';
    if (tela.titulo) {
      const b = document.createElement('b'), sp = document.createElement('span');
      b.textContent = tela.titulo; sp.textContent = tela.sub; titulo.append(b, sp);
    }
    bars.innerHTML = dest.telas.map((_, i) => '<i><u style="width:' + (i < t ? 100 : 0) + '%"></u></i>').join('');
    passado = 0;
  };
  const andar = passo => {
    t += passo;
    if (t >= destaques[d].telas.length) { d++; t = 0; if (d >= destaques.length) return fechar(); }
    else if (t < 0) { if (d > 0) { d--; t = destaques[d].telas.length - 1; } else t = 0; }
    mostrar();
  };
  const relogio = agora => {
    // só conta o tempo depois que a foto carregou
    if (!parado && img.complete && antes) passado += agora - antes;
    antes = agora;
    const barra = bars.children[t];
    if (barra) barra.firstChild.style.width = Math.min(100, passado / TEMPO * 100) + '%';
    if (passado >= TEMPO) andar(1);
    if (sv.classList.contains('open')) raf = requestAnimationFrame(relogio);
  };
  const pausar = v => { parado = v; pausa.textContent = v ? '▶' : '❚❚'; pausa.setAttribute('aria-label', v ? 'Continuar' : 'Pausar'); };
  const abrir = (i, origem) => {
    d = i; t = 0; antes = 0; voltarPara = origem;
    sv.classList.add('open'); document.body.style.overflow = 'hidden';
    document.querySelector('#heroVideo')?.pause();
    pausar(false); mostrar(); $('#svX').focus();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(relogio);
  };
  function fechar() {
    sv.classList.remove('open'); document.body.style.overflow = '';
    cancelAnimationFrame(raf); voltarPara?.focus({ preventScroll: true });
    document.querySelector('#heroVideo.on')?.play().catch(() => {});
  }

  destaques.forEach((dest, i) => {
    const b = document.createElement('button'), anel = document.createElement('span'), f = new Image(), n = document.createElement('small');
    b.type = 'button'; b.className = 'bola'; b.setAttribute('aria-label', 'Ver destaque de ' + dest.nome);
    f.src = dest.telas[0].src; f.alt = ''; f.loading = 'lazy'; n.textContent = dest.sigla;
    anel.append(f); b.append(anel, n);
    b.addEventListener('click', () => abrir(i, b));
    $('#bolas').append(b);
  });
  $('#svX').addEventListener('click', fechar);
  $('#svAnt').addEventListener('click', () => andar(-1));
  $('#svProx').addEventListener('click', () => andar(1));
  pausa.addEventListener('click', () => pausar(!parado));
  sv.addEventListener('click', e => { if (e.target === sv) fechar(); });
  addEventListener('keydown', e => {
    if (!sv.classList.contains('open')) return;
    if (e.key === 'Escape') fechar();
    if (e.key === 'ArrowRight') andar(1);
    if (e.key === 'ArrowLeft') andar(-1);
  });
})();
