import './style.css';

const C = { email: 'info@nexodeltatech.com', tel: '+244 940 982 108', tel2: '+244 952 103 491', nif: '5003617530' };

// ---------- Dados ----------
const servicos = [
  ['Desenvolvimento Tecnológico', 'Software à medida, aplicações web e móveis, integrações e automação de processos.'],
  ['Soluções Empresariais', 'Sistemas de gestão e plataformas digitais para empresas e instituições.'],
  ['Consultoria e Integração', 'Diagnóstico, arquitectura e integração de sistemas e serviços digitais.'],
  ['Formação e Capacitação', 'Programas de formação tecnológica para equipas, estudantes e profissionais.'],
  ['Suporte e Assistência', 'Suporte técnico, manutenção e acompanhamento contínuo.'],
  ['Parcerias Estratégicas', 'Colaboração com empresas e instituições para criar valor em conjunto.']
];
const solucoes = [
  ['SIGMA', 'Plataforma Integrada', 'Plataforma integrada de gestão. A autenticação/SSO aguarda especificação oficial.'],
  ['NEXA', 'Soluções Inteligentes', 'Soluções inteligentes para automatizar e optimizar operações.'],
  ['Tunucha IA', 'Assistente de IA', 'Assistente de inteligência artificial para apoio a pessoas e organizações.'],
  ['JOZABANK', 'Soluções Financeiras Integradas', 'Soluções financeiras integradas. Confirmar conteúdo público antes do lançamento.'],
  ['Informação SIGMA', 'Informação e Comunicação', 'Canal de informação e comunicação do ecossistema SIGMA.']
];

// Menu: [rótulo, id da secção, submenu opcional [rótulo, acção]]
const menu = [
  ['Início', 'inicio'],
  ['Sobre Nós', 'sobre', [['Quem somos', 'sobre'], ['Contactos', 'contactos']]],
  ['Serviços', 'servicos', servicos.map((s, i) => [s[0], 'servico:' + i])],
  ['Soluções', 'solucoes', solucoes.map((s, i) => [s[0], 'solucao:' + i])],
  ['Produtos', 'produtos', solucoes.map((s, i) => [s[0], 'solucao:' + i])],
  ['Portfólio', 'portfolio'],
  ['Formação', 'formacao', [['Formação e Capacitação', 'formacao'], ['Pedir informações', 'modal:contacto']]],
  ['Estágios', 'estagios', [['Oportunidades', 'estagios'], ['Manifestar interesse', 'modal:estagio']]],
  ['Parcerias', 'parcerias'],
  ['Notícias', 'noticias'],
  ['Contactos', 'contactos']
];

// ---------- Layout ----------
const nav = menu.map(([l, id, sub]) => sub
  ? `<li class="has-sub"><a href="#${id}" data-go="${id}" data-toggle>${l} ▾</a><ul class="sub">${sub.map(([sl, a]) => `<li><a href="#" data-go="${a}">${sl}</a></li>`).join('')}</ul></li>`
  : `<li><a href="#${id}" data-go="${id}">${l}</a></li>`).join('');

document.querySelector('#app').innerHTML = `
<div class="topbar"><span>${C.tel}</span><span>${C.email}</span><span>Luanda, Angola</span></div>
<header class="header"><a class="logo" href="#inicio" data-go="inicio"><b>NEXO</b><small>DELTA TECH</small></a>
  <button class="burger" aria-label="Menu" aria-expanded="false">☰</button>
  <nav class="nav"><ul>${nav}</ul>
    <div class="cta"><a href="#" class="btn ghost" data-go="modal:acesso">Área de Acesso</a><a href="#" class="btn" data-go="modal:proposta">Solicitar Proposta ›</a></div>
  </nav></header>
<main>
<section id="inicio" class="hero"><div><p class="eyebrow">TECNOLOGIA · SERVIÇOS · INOVAÇÃO</p>
  <a href="#" class="btn" data-go="solucoes">Conheça as nossas soluções ›</a> <a href="#" class="btn ghost light" data-go="modal:contacto">Fale com a nossa equipa</a></div>
  <div class="slogan"><span>INOVAR.</span><span>CONECTAR.</span><span>TRANSFORMAR.</span></div></section>
<section id="servicos" class="strip">${servicos.map((s, i) => `<button data-go="servico:${i}">${s[0]}</button>`).join('')}</section>
<section id="solucoes" class="wrap"><p class="eyebrow dark">SOLUÇÕES QUE SE CONECTAM</p>
  <h2>O nosso <span>ecossistema</span></h2><p>Um conjunto integrado de produtos e soluções para impulsionar o seu potencial.</p>
  <div id="produtos" class="cards">${solucoes.map((s, i) => `<button class="card" data-go="solucao:${i}"><b>${s[0]}</b><small>${s[1]}</small></button>`).join('')}</div></section>
<section id="formacao" class="banner"><div><p class="eyebrow">FUTURO</p><h3>Formação, Estágios e Oportunidades</h3><p>Conheça os nossos programas de formação e estágios.</p>
  <a href="#" class="btn ghost light" data-go="estagios">Saber mais ›</a></div></section>
<section id="noticias" class="three">
  <div><h3>Últimas Notícias</h3><p><b>Acompanhe as novidades da Nexo Delta Tech.</b><br><small>As notícias e comunicados serão publicados aqui.</small></p></div>
  <div id="parcerias"><h3>Os nossos Parceiros</h3><p>Construindo juntos um futuro melhor.</p><a href="#" class="btn ghost" data-go="modal:parceria">Seja nosso parceiro ›</a></div>
  <div><h3>Vamos Conversar?</h3><p>Tem um projecto em mente? Estamos prontos para ajudar.</p><a href="#" class="btn" data-go="modal:contacto">Contacte-nos ›</a></div></section>
<section id="sobre" class="wrap about"><div><p class="eyebrow dark">QUEM SOMOS</p><h2>Ideias que conectam.<br><span>Tecnologia que transforma.</span></h2></div>
  <p>A Nexo Delta Tech desenvolve e promove soluções tecnológicas e serviços digitais orientados para pessoas, empresas e instituições. Trabalhamos para aproximar tecnologia, conhecimento e oportunidades.</p>
  <a href="#" class="btn ghost" data-go="modal:contacto">Fale connosco ›</a></section>
<section id="portfolio" class="dark-band"><div><p class="eyebrow">PORTFÓLIO</p><h2>Conheça o que podemos <span>construir em conjunto.</span></h2></div>
  <p>Explore as nossas áreas de actuação e apresente-nos o seu próximo desafio.</p><a href="#" class="btn" data-go="modal:proposta">Apresentar projecto ›</a></section>
<section id="estagios" class="intern"><div><b>Oportunidades de Estágio</b><br><small>Consulte os programas e manifeste o seu interesse.</small></div>
  <a href="#" class="btn" data-go="modal:estagio">Manifestar interesse ›</a></section>
</main>
<footer id="contactos"><div class="fnav">${['sobre:Empresa', 'solucoes:Soluções', 'produtos:Produtos', 'formacao:Formação', 'parcerias:Parcerias', 'noticias:Notícias', 'contactos:Contactos'].map(x => { const [id, l] = x.split(':'); return `<a href="#${id}" data-go="${id}">${l}</a>`; }).join('')}</div>
  <address><b>NEXO DELTA TECH — TECNOLOGIA E SERVISOS, LDA</b><br>NIF: ${C.nif}<br>${C.tel} · ${C.tel2}<br><a href="mailto:${C.email}">${C.email}</a></address>
  <p class="copy">© 2026 Nexo Delta Tech. Todos os direitos reservados.</p></footer>
<div class="overlay" hidden><div class="modal" role="dialog" aria-modal="true"><button class="x" aria-label="Fechar">×</button><div class="mbody"></div></div></div>`;

// ---------- Modais ----------
const overlay = document.querySelector('.overlay'), mbody = overlay.querySelector('.mbody');
const openModal = html => { mbody.innerHTML = html; overlay.hidden = false; document.body.style.overflow = 'hidden'; };
const closeModal = () => { overlay.hidden = true; document.body.style.overflow = ''; };
overlay.addEventListener('click', e => { if (e.target === overlay || e.target.closest('.x')) closeModal(); });

const field = (n, l, t = 'text', req = true) => `<label>${l}<input name="${n}" type="${t}" ${req ? 'required' : ''}></label>`;
const forms = {
  contacto: ['Fale com a nossa equipa', [field('nome', 'Nome'), field('email', 'E-mail', 'email'), field('tel', 'Telefone', 'tel', false), '<label>Mensagem<textarea name="msg" rows="4" required></textarea></label>']],
  proposta: ['Solicitar Proposta', [field('nome', 'Nome / Empresa'), field('email', 'E-mail', 'email'), field('tel', 'Telefone', 'tel', false), '<label>Descreva o projecto<textarea name="msg" rows="4" required></textarea></label>']],
  estagio: ['Manifestar interesse em estágio', [field('nome', 'Nome completo'), field('email', 'E-mail', 'email'), field('tel', 'Telefone', 'tel'), field('curso', 'Curso / Área'), '<label>Mensagem<textarea name="msg" rows="3"></textarea></label>']],
  parceria: ['Seja nosso parceiro', [field('nome', 'Nome / Empresa'), field('email', 'E-mail', 'email'), '<label>Como podemos colaborar?<textarea name="msg" rows="4" required></textarea></label>']]
};
function showForm(key) {
  const [title, fields] = forms[key];
  openModal(`<h3>${title}</h3><form data-key="${key}">${fields.join('')}
    <label class="check"><input type="checkbox" required> Aceito ser contactado e o tratamento dos meus dados para este pedido.</label>
    <button class="btn" type="submit">Enviar</button></form>`);
}
mbody.addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target, d = Object.fromEntries(new FormData(f));
  const body = Object.entries(d).map(([k, v]) => `${k}: ${v}`).join('\n');
  location.href = `mailto:${C.email}?subject=${encodeURIComponent(forms[f.dataset.key][0])}&body=${encodeURIComponent(body)}`;
  mbody.innerHTML = '<h3>Obrigado!</h3><p>O seu cliente de e-mail foi aberto com a mensagem pronta a enviar.</p>';
});

// ---------- Acções (menu, botões, cartões) ----------
function go(a) {
  closeMenus();
  if (a.startsWith('modal:')) {
    const k = a.slice(6);
    if (k === 'acesso') openModal(`<h3>Área de Acesso</h3><p>A integração SIGMA/SSO aguarda especificação oficial.</p><p><a class="btn" href="/admin">Entrar no Backoffice</a></p>`);
    else showForm(k);
  } else if (a.startsWith('servico:')) {
    const s = servicos[+a.slice(8)];
    openModal(`<h3>${s[0]}</h3><p>${s[1]}</p><button class="btn" data-go="modal:proposta">Solicitar Proposta ›</button>`);
  } else if (a.startsWith('solucao:')) {
    const s = solucoes[+a.slice(8)];
    openModal(`<h3>${s[0]}</h3><p><b>${s[1]}</b></p><p>${s[2]}</p><button class="btn" data-go="modal:contacto">Saber mais ›</button>`);
  } else {
    closeModal();
    document.getElementById(a)?.scrollIntoView({ behavior: 'smooth' });
    history.replaceState(null, '', '#' + a);
  }
}
function closeMenus() {
  document.querySelectorAll('.has-sub.open').forEach(x => x.classList.remove('open'));
  document.querySelector('.nav').classList.remove('open');
}
document.addEventListener('click', e => {
  const t = e.target.closest('[data-go]');
  if (t) {
    e.preventDefault();
    const li = t.closest('.has-sub');
    // Em ecrã pequeno, o 1.º toque no item com submenu abre o submenu
    if (t.hasAttribute('data-toggle') && matchMedia('(max-width:980px)').matches && !li.classList.contains('open')) {
      li.classList.add('open'); return;
    }
    return go(t.dataset.go);
  }
  if (e.target.closest('.burger')) {
    const n = document.querySelector('.nav'); n.classList.toggle('open');
    return e.target.setAttribute('aria-expanded', n.classList.contains('open'));
  }
  if (!e.target.closest('.nav')) closeMenus();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); closeMenus(); } });

// Marca o separador activo ao fazer scroll
const links = [...document.querySelectorAll('.nav > ul > li > a')];
const io = new IntersectionObserver(es => es.forEach(en => {
  if (en.isIntersecting) links.forEach(a => a.classList.toggle('active', a.dataset.go === en.target.id));
}), { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('main section[id]').forEach(s => io.observe(s));
if (location.hash) setTimeout(() => document.getElementById(location.hash.slice(1))?.scrollIntoView(), 100);
