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
      {label:'Separação',                icon:'boxes',        href:'separacao.html', key:'separacao'},
      {label:'Expedição',                icon:'truck',        href:'expedicao.html', key:'expedicao'},
      {label:'Controle de Qualidade',    icon:'shield-check', href:'qualidade.html', key:'qualidade'},
      {label:'Comandas',                 icon:'file-text',    href:'#', key:'comandas'}
    ]},
    {name:'Transporte',           icon:'truck',          closed:true, items:[]}
  ],
  user:{name:'Admin', short:'Olá, Admin', role:'admin@gao.com', initials:'AD', photo:''}
};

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

/* resumo lateral: a altura cabe sempre no que sobra da tela (o botão de finalizar nunca fica cortado) */
document.addEventListener('DOMContentLoaded',function(){
  var el=document.querySelector('.crm-sum'); if(!el) return;
  function fit(){
    if(!matchMedia('(min-width:1101px)').matches){ el.style.maxHeight=''; return; }
    var top=Math.max(el.getBoundingClientRect().top, parseFloat(getComputedStyle(el).top)||0);
    el.style.maxHeight=Math.max(260,window.innerHeight-top-20)+'px';
  }
  fit(); window.addEventListener('resize',fit); window.addEventListener('scroll',fit,{passive:true});
  setTimeout(fit,300);
});
