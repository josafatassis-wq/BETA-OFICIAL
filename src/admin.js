import './admin.css';
import { supabase, supabaseConfigured } from './supabase.js';
import { createIcons, ShieldCheck, LogIn, Save, LogOut, RefreshCw, AlertCircle, FileText, MessageSquare, BriefcaseBusiness } from 'lucide';
const icons={ShieldCheck,LogIn,Save,LogOut,RefreshCw,AlertCircle,FileText,MessageSquare,BriefcaseBusiness};
const app=document.querySelector('#adminApp');
const defaults={legalName:'NEXO DELTA TECH — TECNOLOGIA E SERVISOS, LDA',nif:'5003617530',phones:['+244 940 982 108','+244 952 103 491'],email:'info@nexodeltatech.com',location:'Luanda, Angola',socials:{facebook:'',instagram:'',linkedin:'',tiktok:'',youtube:''},heroTitle:'Conectamos tecnologia, pessoas e oportunidades.',heroDescription:'Soluções digitais, serviços tecnológicos e inovação para empresas e instituições.'};
function drawLogin(message=''){app.innerHTML=`<main class="admin-shell"><section class="admin-card"><div class="admin-icon"><i data-lucide="shield-check"></i></div><span class="admin-kicker">NEXO DELTA TECH</span><h1>Backoffice</h1><p>Acesso reservado a utilizadores administrativos autorizados.</p>${message?`<div class="admin-alert">${message}</div>`:''}<form id="loginForm"><label>E-mail<input name="email" type="email" required autocomplete="username"></label><label>Palavra-passe<input name="password" type="password" required autocomplete="current-password"></label><button class="admin-primary" type="submit"><i data-lucide="log-in"></i> Iniciar sessão</button></form><a class="back-link" href="/">Voltar ao website</a></section></main>`;createIcons({icons});document.querySelector('#loginForm').addEventListener('submit',login);}
async function login(e){e.preventDefault();if(!supabaseConfigured)return drawLogin('Configure VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY antes de iniciar sessão.');const f=new FormData(e.currentTarget);const {data,error}=await supabase.auth.signInWithPassword({email:f.get('email'),password:f.get('password')});if(error)return drawLogin(error.message);await guard(data.session);}
async function guard(session){if(!session)return drawLogin();const role=session.user.app_metadata?.role;if(role!=='admin'){await supabase.auth.signOut();return drawLogin('Esta conta não possui autorização de Administrador do Website. Solicite ao administrador geral a atribuição de acesso.');}drawDashboard(session.user);}
async function drawDashboard(user){app.innerHTML=`<div class="admin-layout"><aside class="admin-sidebar"><div class="admin-brand"><i data-lucide="shield-check"></i><span>NEXO DELTA TECH<small>BACKOFFICE</small></span></div><a class="side-active" href="#settings"><i data-lucide="file-text"></i> Conteúdo do website</a><a href="#requests"><i data-lucide="message-square"></i> Pedidos recebidos</a><div class="side-bottom"><span>${user.email}</span><button id="logout"><i data-lucide="log-out"></i> Terminar sessão</button></div></aside><main class="admin-main"><header><div><span class="admin-kicker">GESTÃO INSTITUCIONAL</span><h1>Gestão do Website</h1><p>Actualize os contactos, os canais oficiais e as informações públicas.</p></div><a href="/" class="preview-link">Ver website ↗</a></header><section class="admin-section" id="settings"><div class="section-head"><div><h2>Configurações públicas</h2><p>Os dados guardados serão apresentados no website institucional.</p></div><button id="reload" class="admin-secondary"><i data-lucide="refresh-cw"></i> Recarregar</button></div><div class="editor-card"><label>Configuração JSON<textarea id="settingsJson" spellcheck="false"></textarea></label><div class="editor-foot"><span>Campos: legalName, nif, phones, email, location, socials, heroTitle, heroDescription</span><button id="saveSettings" class="admin-primary"><i data-lucide="save"></i> Guardar alterações</button></div></div></section><section class="admin-section" id="requests"><div class="section-head"><div><h2>Pedidos recebidos</h2><p>Mensagens, solicitações de propostas e interesse em estágios.</p></div><button id="loadRequests" class="admin-secondary"><i data-lucide="refresh-cw"></i> Actualizar</button></div><div id="requestsTable" class="requests-table"><p>Seleccione Actualizar para consultar os pedidos.</p></div></section></main></div>`;createIcons({icons});document.querySelector('#logout').onclick=async()=>{await supabase.auth.signOut();drawLogin();};document.querySelector('#reload').onclick=loadSettings;document.querySelector('#saveSettings').onclick=saveSettings;document.querySelector('#loadRequests').onclick=loadRequests;await loadSettings();}
async function loadSettings(){const area=document.querySelector('#settingsJson');if(!area)return;const {data,error}=await supabase.from('site_content').select('content').eq('id','homepage').maybeSingle();if(error){area.value=JSON.stringify(defaults,null,2);alertBox(error.message);return;}area.value=JSON.stringify({...defaults,...(data?.content||{}),socials:{...defaults.socials,...(data?.content?.socials||{})}},null,2);}
async function saveSettings(){const area=document.querySelector('#settingsJson');let content;try{content=JSON.parse(area.value);}catch(e){return alertBox('JSON inválido. Verifique vírgulas, aspas e chavetas.');}const {error}=await supabase.from('site_content').upsert({id:'homepage',content,updated_at:new Date().toISOString()});if(error)return alertBox(error.message);alertBox('Configurações guardadas com sucesso.');}
async function loadRequests(){const box=document.querySelector('#requestsTable');box.innerHTML='A carregar...';const tables=[['contact_messages','Contactos'],['proposal_requests','Propostas'],['internship_interest','Estágios']];let html='';for(const [table,label] of tables){const {data,error}=await supabase.from(table).select('id,name,email,phone,message,created_at').order('created_at',{ascending:false}).limit(30);if(error){html+=`<h3>${label}</h3><p class="request-error">${error.message}</p>`;continue;}html+=`<h3>${label} (${data.length})</h3>${data.length?`<div class="request-list">${data.map(r=>`<article><b>${esc(r.name)}</b><span>${esc(r.email)} · ${esc(r.phone||'Sem telefone')}</span><p>${esc(r.message)}</p><small>${new Date(r.created_at).toLocaleString('pt-PT')}</small></article>`).join('')}</div>`:'<p>Sem pedidos registados.</p>'}`;}box.innerHTML=html;}
function esc(s=''){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}function alertBox(m){let a=document.querySelector('.admin-alert-global');if(!a){a=document.createElement('div');a.className='admin-alert-global';document.querySelector('.admin-main').prepend(a);}a.textContent=m;}
if(!supabaseConfigured)drawLogin('O Supabase ainda não está configurado. Copie .env.example para .env.local e preencha as credenciais.');else supabase.auth.getSession().then(({data})=>guard(data.session));

  /* NEXO DELTA TECH — estilos exclusivos do Backoffice */
:root { font-family: Inter, Arial, sans-serif; color: #10264c; background: #f3f6fb; }
* { box-sizing: border-box; }
body { margin: 0; }
button, input, textarea, select { font: inherit; }
button { cursor: pointer; }
.admin-login-shell { min-height: 100vh; display: grid; place-items: center; padding: 24px; background: radial-gradient(circle at 80% 10%, #0b5bb9, #061a40 58%, #020d24); }
.admin-login-card { width: min(430px, 100%); padding: 36px; border-radius: 20px; background: #fff; box-shadow: 0 25px 80px #0004; }
.admin-mark { width: 54px; height: 54px; display: grid; place-items: center; border-radius: 15px; color: #0873ed; background: #eaf3ff; margin-bottom: 20px; }
.admin-mark svg { width: 28px; height: 28px; }
.admin-kicker { color: #0873ed; font-size: 10px; font-weight: 800; letter-spacing: 1.6px; }
.admin-login-card h1 { margin: 8px 0; font-size: 28px; }
.admin-login-card p { color: #65748b; font-size: 13px; line-height: 1.6; }
.admin-login-card form, .form-panel { display: grid; gap: 14px; }
.admin-login-card label, .form-panel label { display: grid; gap: 7px; font-size: 12px; font-weight: 700; }
.admin-login-card input, .form-panel input, .form-panel textarea, .form-panel select, .request-actions select { width: 100%; padding: 12px; border: 1px solid #d8e2f0; border-radius: 9px; background: #fff; color: #10264c; }
.admin-login-card input:focus, .form-panel input:focus, .form-panel textarea:focus, .form-panel select:focus { outline: 2px solid #8dc8ff; border-color: #0873ed; }
.btn-primary, .btn-secondary, .btn-danger, .btn-logout { display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 11px 15px; border: 0; border-radius: 9px; font-size: 12px; font-weight: 700; text-decoration: none; }
.btn-primary { color: #fff; background: linear-gradient(110deg, #00bdf4, #075cf2); }
.btn-secondary { color: #17416f; background: #fff; border: 1px solid #d5e1f1; }
.btn-danger { color: #a52b2b; background: #fff0f0; border: 1px solid #ffd0d0; }
.btn-logout { width: 100%; color: #d9e9ff; background: transparent; border: 1px solid #ffffff30; }
.btn-primary svg, .btn-secondary svg, .btn-danger svg, .btn-logout svg { width: 16px; height: 16px; }
.back-link { display: block; margin-top: 20px; text-align: center; color: #1269dc; font-size: 12px; }
.admin-layout { min-height: 100vh; display: grid; grid-template-columns: 255px minmax(0, 1fr); }
.admin-sidebar { position: sticky; top: 0; height: 100vh; display: flex; flex-direction: column; gap: 16px; padding: 22px 15px; color: #fff; background: #061a40; }
.admin-brand { display: flex; align-items: center; gap: 10px; padding: 4px 8px 20px; font-size: 12px; font-weight: 800; }
.admin-brand > svg { width: 30px; height: 30px; color: #16c9ff; }
.admin-brand span { display: grid; gap: 4px; }
.admin-brand small { color: #76a6df; font-size: 8px; letter-spacing: 1.7px; }
.admin-nav { display: grid; gap: 5px; }
.nav-item { display: flex; align-items: center; gap: 11px; width: 100%; padding: 12px; border: 0; border-radius: 9px; color: #d9e9ff; background: transparent; text-align: left; font-size: 12px; }
.nav-item svg { width: 17px; height: 17px; }
.nav-item:hover, .nav-item.active { color: #fff; background: #0c438c; }
.admin-user { margin-top: auto; display: grid; gap: 10px; padding: 14px 7px 0; border-top: 1px solid #ffffff24; }
.admin-user span { color: #a9c4e8; font-size: 10px; overflow-wrap: anywhere; }
.admin-main { width: 100%; max-width: 1500px; padding: 32px clamp(18px, 4vw, 58px); }
.admin-topbar, .view-heading { display: flex; justify-content: space-between; align-items: center; gap: 18px; margin-bottom: 25px; }
.admin-topbar h1 { margin: 7px 0; font-size: clamp(23px, 3vw, 31px); }
.admin-topbar p, .view-heading p, .helper-text { color: #687891; font-size: 12px; line-height: 1.5; }
.preview-link, .btn-link { color: #0868e7; font-size: 12px; font-weight: 700; text-decoration: none; }
.admin-notice { margin: 0 0 18px; padding: 12px 14px; border-radius: 9px; font-size: 12px; }
.admin-notice.success { color: #17613b; background: #eaf8f0; border: 1px solid #c7ead5; }
.admin-notice.error { color: #a83c24; background: #fff3f0; border: 1px solid #ffd2c8; }
.view-heading h2 { margin: 0; font-size: 20px; }
.stat-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; }
.stat-card, .info-panel, .form-panel, .request-group, .record-card { padding: 18px; border: 1px solid #e1e9f4; border-radius: 14px; background: #fff; box-shadow: 0 6px 20px #0c2a5408; }
.stat-card { display: grid; gap: 12px; }
.stat-card span { color: #687891; font-size: 12px; }
.stat-card strong { color: #075cf2; font-size: 28px; }
.info-panel { margin-top: 18px; }
.info-panel h3 { margin-top: 0; }
.info-panel p { color: #687891; font-size: 13px; }
.form-panel { display: grid; gap: 14px; margin-bottom: 18px; }
.form-panel textarea { min-height: 110px; resize: vertical; }
#settingsJson { min-height: 390px; font: 12px/1.6 Consolas, monospace; }
.form-actions, .record-actions, .request-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 9px; }
.request-groups { display: grid; gap: 18px; }
.request-group h3 { margin: 0 0 12px; font-size: 15px; }
.request-card { padding: 15px; margin: 10px 0; border: 1px solid #e3ebf6; border-radius: 11px; background: #fff; }
.request-card-head { display: flex; justify-content: space-between; gap: 12px; }
.request-card p { font-size: 13px; line-height: 1.5; white-space: pre-wrap; }
.request-card small { color: #71819a; font-size: 10px; }
.request-actions { margin-top: 12px; }
.request-actions label { display: flex; align-items: center; gap: 8px; font-size: 11px; }
.request-actions select { min-width: 145px; padding: 8px; }
.record-list { display: grid; gap: 10px; }
.record-card { display: flex; align-items: center; justify-content: space-between; gap: 16px; }
.record-card p { color: #687891; font-size: 12px; }
.status-pill { display: inline-block; padding: 5px 9px; border-radius: 20px; color: #17416f; background: #eaf3ff; font-size: 10px; }
.empty-state, .error-text { padding: 16px; color: #687891; background: #fff; border-radius: 10px; font-size: 12px; }
.error-text { color: #a52b2b; }
@media (max-width: 900px) { .admin-layout { grid-template-columns: 210px minmax(0, 1fr); } .stat-grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 680px) {
  .admin-layout { display: block; }
  .admin-sidebar { position: static; height: auto; padding: 12px; }
  .admin-brand { padding: 4px 5px 10px; }
  .admin-nav { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .nav-item { padding: 10px 8px; font-size: 11px; }
  .admin-user { margin-top: 4px; }
  .admin-main { padding: 22px 14px; }
  .admin-topbar, .view-heading { align-items: flex-start; flex-direction: column; }
  .record-card, .request-card-head { align-items: flex-start; flex-direction: column; }
  .stat-grid { gap: 9px; }
  .stat-card { padding: 13px; }
}
