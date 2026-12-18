import './style.css';
import { supabase, supabaseConfigured, submitLead } from './supabase.js';
import { createIcons, Menu, X, ChevronDown, ChevronRight, Code2, Building2, CloudUpload, GraduationCap, Headset, Handshake, Sigma, BrainCircuit, Landmark, Info, ArrowRight, Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Youtube, Send, Globe2, ShieldCheck, BriefcaseBusiness, Sparkles, CheckCircle2, ExternalLink, UserRound, FileText, MessageCircle, Users } from 'lucide';

const icons = {Menu, X, ChevronDown, ChevronRight, Code2, Building2, CloudUpload, GraduationCap, Headset, Handshake, Sigma, BrainCircuit, Landmark, Info, ArrowRight, Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Youtube, Send, Globe2, ShieldCheck, BriefcaseBusiness, Sparkles, CheckCircle2, ExternalLink, UserRound, FileText, MessageCircle, Users};
let cfg = {
  legalName: 'NEXO DELTA TECH — TECNOLOGIA E SERVISOS, LDA', nif: '5003617530',
  phones: ['+244 940 982 108', '+244 952 103 491'], email: 'info@nexodeltatech.com', location: 'Luanda, Angola',
  socials: { facebook: '', instagram: '', linkedin: '', tiktok: '', youtube: '' }
};
const products = [
  {name:'SIGMA', subtitle:'Plataforma Integrada', icon:'sigma', desc:'Um ecossistema digital para aproximar pessoas, organizações e oportunidades.'},
  {name:'NEXA', subtitle:'Soluções Inteligentes', icon:'nexa', desc:'Soluções digitais concebidas para apoiar experiências e operações inteligentes.'},
  {name:'Tunucha IA', subtitle:'Assistente de IA', icon:'brain', desc:'Assistência inteligente e apoio digital através de inteligência artificial.'},
  {name:'JOZABANK', subtitle:'Soluções Financeiras Integradas', icon:'bank', desc:'Uma proposta de soluções tecnológicas para serviços financeiros.'},
  {name:'Informação SIGMA', subtitle:'Informação e Comunicação', icon:'info', desc:'Informação institucional e conteúdos relacionados com o ecossistema SIGMA.'}
];
const services = [
  ['code','Desenvolvimento Tecnológico','Aplicações, plataformas e soluções digitais.'],
  ['building','Soluções Empresariais','Tecnologia para apoiar a gestão e a evolução das organizações.'],
  ['cloud','Consultoria e Integração','Acompanhamento tecnológico e integração de soluções.'],
  ['education','Formação e Capacitação','Programas de aprendizagem e desenvolvimento de competências.'],
  ['support','Suporte e Assistência','Acompanhamento e assistência em soluções tecnológicas.'],
  ['partners','Parcerias Estratégicas','Colaboração para desenvolver novas oportunidades.' ]
];
const nav = ['Início','Sobre Nós','Serviços','Soluções','Produtos','Portefólio','Formação','Estágios','Parcerias','Notícias','Contactos'];
const iconName = {code:'code-2',building:'building-2',cloud:'cloud-upload',education:'graduation-cap',support:'headset',partners:'handshake',sigma:'sigma',brain:'brain-circuit',bank:'landmark',info:'info'};
function icon(name, cls='') { return `<i data-lucide="${iconName[name]||name}" class="${cls}"></i>`; }
function socialIcon(name) { return name==='tiktok' ? '<span class="tiktok-mark">♪</span>' : icon(name); }
function socialLinks() { return Object.entries(cfg.socials).map(([name,url]) => `<a class="social-link" href="${url||'#social-pending'}" ${url?'target="_blank" rel="noopener noreferrer"':'data-pending="true"'} aria-label="${name}">${socialIcon(name)}</a>`).join(''); }
function escapeHtml(value='') { return String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'); }
function render() {
 document.querySelector('#app').innerHTML = `
  <div class="utility"><div class="wrap utility-inner"><div class="utility-contact"><a href="tel:${cfg.phones[0].replaceAll(' ','')}">${icon('phone')} ${cfg.phones[0]}</a><a href="mailto:${cfg.email}">${icon('mail')} ${cfg.email}</a><span>${icon('map-pin')} ${cfg.location}</span></div><div class="utility-right"><div class="social-mini">${socialLinks()}</div><span class="lang">PT <b>|</b> EN</span></div></div></div>
  <header class="header"><div class="wrap header-inner"><a href="#inicio" class="brand" aria-label="Nexo Delta Tech - Início"><img src="/assets/nexo-logo.png" alt="NEXO DELTA TECH — Connecting Ideas to the Future"></a><button class="mobile-toggle" id="mobileToggle" aria-label="Abrir menu">${icon('menu')}</button><nav class="main-nav" id="mainNav">${nav.map((n,i)=>`<a href="#${['inicio','sobre','servicos','solucoes','produtos','portfolio','formacao','estagios','parcerias','noticias','contactos'][i]}" class="${i===0?'active':''}">${n}${[1,2,3,4,6,7].includes(i)?icon('chevron-down','nav-chevron'):''}</a>`).join('')}</nav><div class="header-actions"><button class="btn btn-outline access-btn" data-modal="access">Área de Acesso ${icon('user-round')}</button><button class="btn btn-primary" data-modal="proposal">Solicitar Proposta ${icon('chevron-right')}</button></div></div></header>
  <main>
   <section class="hero" id="inicio"><div class="hero-grid"></div><div class="hero-globe"><div class="globe-core"><div class="globe-lines"></div><div class="globe-shine"></div></div><div class="hero-orbit"></div><div class="hero-monogram">N</div></div><div class="wrap hero-content"><div class="hero-copy"><span class="eyebrow">TECNOLOGIA · SERVIÇOS · INOVAÇÃO</span><h1>${escapeHtml(cfg.heroTitle).replace('oportunidades.','<em>oportunidades.</em>')}</h1><p>${escapeHtml(cfg.heroDescription)}</p><div class="hero-buttons"><a href="#solucoes" class="btn btn-primary">Conheça as nossas soluções ${icon('chevron-right')}</a><a href="#contactos" class="btn btn-glass">Fale com a nossa equipa ${icon('users')}</a></div></div><div class="hero-slogan"><span></span><strong>INOVAR.<br> CONECTAR.<br> TRANSFORMAR.</strong></div></div><div class="hero-city"></div></section>
   <section class="service-strip wrap" id="servicos">${services.map(([ic,n])=>`<a href="#contactos" class="service-chip">${icon(ic)}<strong>${n}</strong></a>`).join('')}</section>
   <section class="ecosystem section-light" id="solucoes"><div class="wrap"><div class="section-heading"><div><span class="section-kicker">SOLUÇÕES QUE SE CONECTAM</span><h2>O nosso <em>ecossistema</em></h2><p>Um conjunto integrado de produtos e soluções para impulsionar o seu potencial.</p></div><a class="btn btn-small btn-outline" href="#produtos">Explorar o ecossistema ${icon('arrow-right')}</a></div><div class="product-grid" id="produtos">${products.map((p,i)=>`<article class="product-card" data-product="${i}"><div class="product-symbol">${p.icon==='nexa'?'<span class="nexa-symbol">N</span>':icon(p.icon)}</div><h3>${p.name}</h3><p>${p.subtitle}</p><button class="circle-arrow" aria-label="Saber mais sobre ${p.name}" data-product-open="${i}">${icon('arrow-right')}</button></article>`).join('')}</div></div></section>
   <section class="training-banner" id="formacao"><div class="training-copy"><div class="training-icon">${icon('graduation-cap')}</div><div><span class="section-kicker">CAPACITAR PARA O FUTURO</span><h2>Formação, Estágios e Oportunidades</h2><p>Invista no seu futuro com os nossos programas<br> de formação e estágios.</p></div><a href="#estagios" class="btn btn-glass">Saber mais ${icon('chevron-right')}</a></div><div class="training-photo" role="img" aria-label="Estudantes a colaborar num ambiente de aprendizagem"></div></section>
   <section class="bottom-panels wrap"><div class="panel news-panel" id="noticias"><div class="panel-title"><h3>Últimas Notícias</h3><a href="#noticias">Ver todas as notícias ${icon('arrow-right')}</a></div><div class="news-empty"><div class="news-art">${icon('brain-circuit')}</div><div><span class="date-label">ACTUALIZAÇÕES INSTITUCIONAIS</span><strong>Acompanhe as novidades da Nexo Delta Tech.</strong><p>As notícias e comunicados serão publicados aqui.</p></div></div></div><div class="panel partner-panel" id="parcerias"><div class="panel-title"><h3>Os nossos Parceiros</h3><a href="#contactos">Seja nosso parceiro ${icon('arrow-right')}</a></div><p class="panel-subtitle">Construindo juntos um futuro melhor.</p><div class="partner-callout"><span>${icon('handshake')}</span><strong>Vamos construir novas oportunidades.</strong><a href="#contactos">Conheça as possibilidades de parceria</a></div></div><div class="panel contact-panel" id="contactos"><div><h3>Vamos Conversar?</h3><p>Tem um projecto em mente?<br>Estamos prontos para ajudar.</p><button class="btn btn-primary" data-modal="contact">Contacte-nos ${icon('chevron-right')}</button></div><div class="contact-graphic">${icon('headset')}</div></div></section>
   <section class="about-band" id="sobre"><div class="wrap about-inner"><div><span class="section-kicker">QUEM SOMOS</span><h2>Ideias que conectam.<br><em>Tecnologia que transforma.</em></h2></div><p>A Nexo Delta Tech desenvolve e promove soluções tecnológicas e serviços digitais orientados para pessoas, empresas e instituições. Trabalhamos para aproximar tecnologia, conhecimento e oportunidades.</p><a class="btn btn-outline" href="#contactos">Fale connosco ${icon('arrow-right')}</a></div></section>
   <section class="portfolio-band" id="portfolio"><div class="wrap portfolio-inner"><div><span class="section-kicker">PORTFÓLIO</span><h2>Conheça o que podemos<br><em>construir em conjunto.</em></h2></div><p>Explore as nossas áreas de actuação e apresente-nos o seu próximo desafio.</p><a class="btn btn-primary" href="#contactos">Apresentar projecto ${icon('arrow-right')}</a></div></section>
   <section class="internship-anchor" id="estagios"><div class="wrap internship-inner"><div>${icon('graduation-cap')}<div><h2>Oportunidades de Estágio</h2><p>Consulte os programas e manifeste o seu interesse.</p></div></div><button class="btn btn-primary" data-modal="internship">Manifestar interesse ${icon('arrow-right')}</button></div></section>
  </main>
  <footer class="footer"><div class="wrap footer-main"><a href="#inicio" class="footer-brand"><img src="/assets/nexo-logo.png" alt="Nexo Delta Tech"></a><nav class="footer-nav"><a href="#sobre">Empresa</a><a href="#solucoes">Soluções</a><a href="#produtos">Produtos</a><a href="#formacao">Formação</a><a href="#parcerias">Parcerias</a><a href="#noticias">Notícias</a><a href="#contactos">Contactos</a></nav><div class="footer-social">${socialLinks()}</div><div class="footer-legal"><strong>${cfg.legalName}</strong><span>NIF: ${cfg.nif}</span><span>${cfg.phones.join(' · ')}</span><a href="mailto:${cfg.email}">${cfg.email}</a></div></div><div class="footer-bottom"><div class="wrap"><span>© ${new Date().getFullYear()} Nexo Delta Tech. Todos os direitos reservados.</span><div><a href="#termos" data-static="terms">Termos e Condições</a><a href="#privacidade" data-static="privacy">Política de Privacidade</a><a href="#seguranca" data-static="security">Segurança</a></div></div></div></footer>
  <div class="modal-backdrop" id="modalBackdrop" aria-hidden="true"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle"><button class="modal-close" id="modalClose" aria-label="Fechar">${icon('x')}</button><div id="modalContent"></div></section></div><div class="toast" id="toast" role="status"></div>`;
 bind(); createIcons({icons});
}
function bind(){
 const navEl=document.querySelector('#mainNav');
 const mobileToggle=document.querySelector('#mobileToggle');
 mobileToggle.addEventListener('click',()=>{
  const isOpen=navEl.classList.toggle('open');
  mobileToggle.setAttribute('aria-expanded',String(isOpen));
  mobileToggle.setAttribute('aria-label',isOpen?'Fechar menu':'Abrir menu');
  mobileToggle.innerHTML=isOpen?icon('x'):icon('menu');
  createIcons({icons});
 });
 navEl.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
  navEl.classList.remove('open');
  mobileToggle.setAttribute('aria-expanded','false');
  mobileToggle.setAttribute('aria-label','Abrir menu');
  mobileToggle.innerHTML=icon('menu');
  createIcons({icons});
 }));
 document.querySelectorAll('[data-modal]').forEach(b=>b.addEventListener('click',()=>openModal(b.dataset.modal)));
 document.querySelectorAll('[data-product-open]').forEach(b=>b.addEventListener('click',()=>openProduct(Number(b.dataset.productOpen))));
 document.querySelectorAll('[data-pending]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();toast('O endereço desta rede social será configurado quando os links oficiais forem fornecidos.');}));
 document.querySelectorAll('[data-static]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();openPolicy(a.dataset.static);}));
 document.querySelector('#modalClose').addEventListener('click',closeModal);document.querySelector('#modalBackdrop').addEventListener('click',e=>{if(e.target.id==='modalBackdrop')closeModal();});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal();});
}
function openModal(type){const titles={proposal:'Solicitar uma proposta',contact:'Fale com a nossa equipa',internship:'Interesse em formação e estágios',access:'Área de Acesso'};let body='';
 if(type==='access') body=`<span class="modal-kicker">ÁREA RESERVADA</span><h2 id="modalTitle">${titles[type]}</h2><p>Escolha o ambiente ao qual pretende aceder. A autenticação será disponibilizada de acordo com o seu perfil.</p><div class="access-options"><a href="#" data-auth="login">${icon('user-round')}<span><b>Área de Cliente</b><small>Acesso de clientes e utilizadores</small></span>${icon('chevron-right')}</a><a href="#" data-auth="company">${icon('building-2')}<span><b>Portal Empresarial</b><small>Acesso de empresas e instituições</small></span>${icon('chevron-right')}</a><a href="#" data-auth="student">${icon('graduation-cap')}<span><b>Estudantes e Formandos</b><small>Acesso a programas e candidaturas</small></span>${icon('chevron-right')}</a><a href="/admin.html">${icon('shield-check')}<span><b>Backoffice</b><small>Acesso administrativo autorizado</small></span>${icon('chevron-right')}</a></div><p class="form-note">A integração de identidade SIGMA será activada após validação técnica da ligação entre os sistemas.</p>`;
 else body=`<span class="modal-kicker">NEXO DELTA TECH</span><h2 id="modalTitle">${titles[type]}</h2><p>${type==='proposal'?'Partilhe os detalhes do seu projecto para prepararmos o encaminhamento adequado.':type==='internship'?'Deixe os seus contactos para receber informações sobre oportunidades.':'Envie-nos uma mensagem. A nossa equipa poderá dar seguimento ao seu pedido.'}</p><form id="leadForm" data-kind="${type}"><div class="form-grid"><label>Nome completo<input name="name" required maxlength="120" placeholder="O seu nome"></label><label>E-mail<input name="email" type="email" required maxlength="160" placeholder="nome@exemplo.com"></label><label>Telefone<input name="phone" type="tel" maxlength="40" placeholder="+244 ..."></label><label>Organização (opcional)<input name="organization" maxlength="160" placeholder="Empresa ou instituição"></label>${type==='proposal'?'<label class="full">Área de interesse<select name="interest" required><option value="">Seleccione uma área</option><option>Desenvolvimento Tecnológico</option><option>Soluções Empresariais</option><option>Consultoria e Integração</option><option>Formação e Capacitação</option><option>Suporte e Assistência</option><option>Outra</option></select></label>':''}<label class="full">Mensagem<textarea name="message" rows="4" required maxlength="3000" placeholder="Descreva brevemente o seu pedido..."></textarea></label><label class="consent full"><input type="checkbox" name="consent" required> Autorizo o tratamento dos dados fornecidos para resposta a este pedido.</label></div><button class="btn btn-primary form-submit" type="submit">Enviar pedido ${icon('send')}</button><p class="form-note">Os dados serão utilizados apenas para dar seguimento ao seu pedido, de acordo com a política de privacidade.</p></form>`;
 document.querySelector('#modalContent').innerHTML=body;document.querySelector('#modalBackdrop').classList.add('show');document.querySelector('#modalBackdrop').setAttribute('aria-hidden','false');createIcons({icons});
 document.querySelectorAll('[data-auth]').forEach(a=>a.addEventListener('click',e=>{
   e.preventDefault();
   const kind=a.dataset.auth;
   const labels={login:'Área de Cliente',company:'Portal Empresarial',student:'Área de Estudantes e Formandos'};
   showAccessInfo(labels[kind]||'Área reservada');
 }));
 const form=document.querySelector('#leadForm');if(form)form.addEventListener('submit',submitForm);
}
function showAccessInfo(label){
 document.querySelector('#modalContent').innerHTML=`
  <span class="modal-kicker">ÁREA RESERVADA</span>
  <h2 id="modalTitle">${label}</h2>
  <p>Este portal ainda não está ligado ao sistema oficial de autenticação. Para não apresentar um acesso que não funciona, pode solicitar à equipa Nexo Delta Tech informações sobre a activação da sua conta.</p>
  <div class="product-modal-actions">
   <button class="btn btn-primary" id="requestAccessBtn" type="button">Solicitar acesso ${icon('arrow-right')}</button>
   <button class="btn btn-outline" id="backAccessBtn" type="button">Voltar</button>
  </div>`;
 createIcons({icons});
 document.querySelector('#requestAccessBtn').addEventListener('click',()=>openModal('contact'));
 document.querySelector('#backAccessBtn').addEventListener('click',()=>openModal('access'));
}
function openProduct(i){const p=products[i];document.querySelector('#modalContent').innerHTML=`<span class="modal-kicker">ECOSSISTEMA NEXO</span><div class="modal-product-icon">${p.icon==='nexa'?'<span class="nexa-symbol">N</span>':icon(p.icon)}</div><h2 id="modalTitle">${p.name}</h2><p class="product-subtitle">${p.subtitle}</p><p>${p.desc}</p><div class="product-modal-actions"><button class="btn btn-primary" data-modal="contact">Solicitar informações ${icon('arrow-right')}</button></div>`;document.querySelector('#modalBackdrop').classList.add('show');document.querySelector('#modalBackdrop').setAttribute('aria-hidden','false');document.querySelector('#modalContent [data-modal]').addEventListener('click',()=>openModal('contact'));createIcons({icons});}
function openPolicy(type){const t={terms:['Termos e Condições','Os termos de utilização serão publicados nesta secção após validação jurídica pela Nexo Delta Tech.'],privacy:['Política de Privacidade','A política de privacidade será disponibilizada após validação das finalidades, prazos de conservação e direitos dos titulares dos dados.'],security:['Segurança','Informações institucionais sobre segurança e protecção dos serviços serão publicadas nesta secção.']}[type];document.querySelector('#modalContent').innerHTML=`<span class="modal-kicker">INFORMAÇÃO INSTITUCIONAL</span><h2 id="modalTitle">${t[0]}</h2><p>${t[1]}</p>`;document.querySelector('#modalBackdrop').classList.add('show');document.querySelector('#modalBackdrop').setAttribute('aria-hidden','false');}
function closeModal(){document.querySelector('#modalBackdrop').classList.remove('show');document.querySelector('#modalBackdrop').setAttribute('aria-hidden','true');}
async function submitForm(e){e.preventDefault();const f=e.currentTarget;const d=Object.fromEntries(new FormData(f).entries());if(!d.consent){toast('É necessário aceitar o tratamento dos dados para enviar o pedido.');return;}const kind=f.dataset.kind;const table=kind==='proposal'?'proposal_requests':kind==='internship'?'internship_interest':'contact_messages';const payload={name:d.name,email:d.email,phone:d.phone||null,organization:d.organization||null,message:d.message,source:'website',consent:true,...(d.interest?{interest:d.interest}:{})};const btn=f.querySelector('button[type=submit]');btn.disabled=true;btn.textContent='A enviar...';try{await submitLead(table,payload);document.querySelector('#modalContent').innerHTML=`<div class="success-state">${icon('check-circle-2')}<h2 id="modalTitle">Pedido enviado</h2><p>Obrigado pelo contacto. O seu pedido foi registado com sucesso.</p><button class="btn btn-primary" id="doneBtn">Fechar</button></div>`;document.querySelector('#doneBtn').addEventListener('click',closeModal);createIcons({icons});}catch(err){btn.disabled=false;btn.innerHTML='Tentar novamente';toast(err.message||'Não foi possível enviar o pedido.');}}
let toastTimer;function toast(msg){const el=document.querySelector('#toast');el.textContent=msg;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),4500);}
async function loadPublicSettings(){ if(!supabaseConfigured) return; try { const {data,error}=await supabase.from('site_content').select('content').eq('id','homepage').maybeSingle(); if(!error && data?.content){ cfg={...cfg,...data.content, socials:{...cfg.socials,...(data.content.socials||{})}}; } } catch(e){ console.warn('Site settings not loaded',e); } }
async function initWebsite(){
 try {
  await loadPublicSettings();
 } catch(error) {
  console.error('Não foi possível carregar as configurações públicas:', error);
 }
 render();
}
initWebsite().catch(error=>{
 console.error('Erro ao iniciar o website:',error);
 const app=document.querySelector('#app');
 if(app) app.innerHTML='<main style="max-width:720px;margin:60px auto;padding:24px;font-family:Arial,sans-serif"><h1>Não foi possível iniciar o website</h1><p>Actualize a página. Se o problema continuar, contacte o suporte técnico.</p><button onclick="location.reload()">Tentar novamente</button></main>';
});
