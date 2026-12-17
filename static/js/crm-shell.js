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
      {label:'Conferência',              icon:'square-check', href:'index.html', key:'conferencia'},
      {label:'Triagem',                  icon:'layers',       href:'triagem.html', key:'triagem'},
      {label:'Montagem de Carga',        icon:'boxes',        href:'#', key:'montagem'},
      {label:'Produtividade p/ Equipe',  icon:'users-round',  href:'#', key:'produtividade'},
      {label:'Expedição',                icon:'truck',        href:'#', key:'expedicao'},
      {label:'Liberação para Transporte',icon:'send',         href:'#', key:'liberacao'},
      {label:'Controle de Qualidade',    icon:'shield-check', href:'#', key:'qualidade'},
      {label:'Comandas',                 icon:'file-text',    href:'#', key:'comandas'}
    ]},
    {name:'Transporte',           icon:'truck',          closed:true, items:[]}
  ],
  user:{name:'Admin', short:'Olá, Admin', role:'admin@gao.com', initials:'AD', photo:''}
};
