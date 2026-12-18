/* GAO CRM — configura o shell (menu, usuário, links) para o CRM. Carregar ANTES de shell.js.
   Estrutura igual à do CRM atual. Para completar um grupo, é só preencher o "items" dele.
   Item: {label, icon, href, key, badge}. Grupo: {name, icon, items, closed}. */
window.GAO_SHELL={
  home:'index.html', profile:'#', login:'#', sub:'Sistemas', sideKey:'gao_crm_side_closed',
  top:[],
  sections:[
    {name:'Área do Cliente',      icon:'users',          closed:true, items:[]},
    {name:'Dashboards',           icon:'chart-column',   closed:true, items:[]},
    {name:'Relatórios',           icon:'file',           closed:true, items:[]},
    {name:'Controle de Acessos',  icon:'key-round',      closed:true, items:[]},
    {name:'Cadastros',            icon:'database',       closed:true, items:[]},
    {name:'Comercial',            icon:'shopping-cart',  closed:true, items:[]},
    {name:'Produção',             icon:'square-kanban',  items:[
      {label:'Lançamento de equipe',  icon:'users-round',  href:'produtividade.html', key:'produtividade'},  /* primeira etapa: o líder lança o turno */
      {label:'Conferência',              icon:'square-check', href:'index.html', key:'conferencia'},
      {label:'Triagem',                  icon:'layers',       href:'triagem.html', key:'triagem'},
      {label:'Montagem de Carga',        icon:'boxes',        href:'#', key:'montagem'},
      {label:'Expedição',                icon:'truck',        href:'#', key:'expedicao'},
      {label:'Liberação para Transporte',icon:'send',         href:'#', key:'liberacao'},
      {label:'Controle de Qualidade',    icon:'shield-check', href:'#', key:'qualidade'},
      {label:'Comandas',                 icon:'file-text',    href:'#', key:'comandas'}
    ]},
    {name:'Transporte',           icon:'truck',          closed:true, items:[]}
  ],
  user:{name:'Admin', short:'Olá, Admin', role:'admin@gao.com', initials:'AD', photo:''}
};

/* menu recolhido: ao passar o mouse ele abre por cima da página para escolher; ao sair (ou ao escolher) volta a ficar recolhido */
(function(){
  var B=document.body, peek=false, tOpen=null, tClose=null;
  function desk(){ return window.matchMedia('(min-width:900px)').matches; }
  function abre(){ if(peek||!B.classList.contains('gao-col')||!desk()) return; peek=true; B.classList.add('crm-peek'); B.classList.remove('gao-col'); }
  function fecha(){ if(!peek) return; peek=false; B.classList.add('gao-col'); B.classList.remove('crm-peek'); }
  document.addEventListener('mouseover',function(e){ var s=e.target.closest&&e.target.closest('.gao-side'); if(!s) return;
    clearTimeout(tClose); if(!peek&&!tOpen) tOpen=setTimeout(function(){ tOpen=null; abre(); },120); });
  document.addEventListener('mouseout',function(e){ var s=e.target.closest&&e.target.closest('.gao-side'); if(!s) return;
    if(e.relatedTarget&&s.contains(e.relatedTarget)) return;
    clearTimeout(tOpen); tOpen=null; clearTimeout(tClose); tClose=setTimeout(fecha,180); });
  /* com o menu aberto pelo mouse, o botão de recolher/expandir fixa o menu aberto */
  document.addEventListener('click',function(e){ if(!peek) return; var tg=e.target.closest&&e.target.closest('#gaoTg,.gao-burger'); if(!tg) return;
    e.stopPropagation(); e.preventDefault(); peek=false; B.classList.remove('crm-peek'); try{ localStorage.setItem('gao_side_collapsed','false'); }catch(x){}
    if(window.lucide) lucide.createIcons(); },true);
})();

/* abre a página já no estado certo do menu, sem animar a troca */
requestAnimationFrame(function(){ requestAnimationFrame(function(){ document.body.classList.remove('crm-noanim'); }); });

/* fixo ao rolar: nas telas de detalhe, a linha do Voltar; nas listas, o título; no lançar, a faixa com Cancelar/Salvar */
document.addEventListener('DOMContentLoaded',function(){
  var sub=document.querySelector('.gpage .gk-subhead'), hd=document.querySelector('.gpage .gk-page-head'), tb=document.querySelector('.gao-topbar');
  var els=document.body.classList.contains('crm-lanc')&&hd?[hd]:(sub?[sub]:(hd?[hd]:[]));
  if(!els.length) return;
  els.forEach(function(e){ e.classList.add('crm-stick'); });
  function pos(){ var cs=tb&&getComputedStyle(tb), t=(cs&&cs.display!=='none'&&cs.position==='fixed')?tb.offsetHeight:0;
    els.forEach(function(e){ e.style.top=t+'px'; e._t=t; t+=e.offsetHeight; }); stuck(); }
  function stuck(){ var last=null; els.forEach(function(e){ var on=window.scrollY>0&&e.getBoundingClientRect().top<=e._t+0.5; e.classList.remove('is-stuck'); if(on) last=e; }); if(last) last.classList.add('is-stuck'); }
  pos(); window.addEventListener('resize',pos); window.addEventListener('scroll',stuck,{passive:true});
});
