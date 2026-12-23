/* GAO CRM — Separação: montagem das gaiolas do cliente com o enxoval limpo.
   A sugestão, o mercado, o saldo e a área crítica vêm do Inventory (estoque); aqui são simulados.
   A separação é por cliente, não precisa de comanda: quando é concluída, as gaiolas ficam prontas
   e entram na comanda do cliente que for expedida primeiro. Concluída, não se edita (só cancela enquanto não for expedida). */
(function(){
  var S={};
  var CAT=[
    {id:'cir',nome:'Cirúrgico',p:['Campo cirúrgico 1,50 x 1,50','Campo cirúrgico 0,90 x 0,90','Avental cirúrgico G','Avental cirúrgico GG']},
    {id:'hot',nome:'Hot. hospitalar',p:['Lençol hospitalar','Fronha hospitalar','Cobertor hospitalar']},
    {id:'pac',nome:'Paciente',p:['Camisola paciente','Pijama calça','Pijama blusa','Toalha de banho','Toalha de rosto']},
    {id:'pro',nome:'Profissional',p:['Calça PRI azul claro P','Calça PRI azul claro M','Calça PRI azul claro G','Calça PRI azul claro GG','Calça PRI azul claro XG','Calça PRI cinza M','Calça PRI cinza G','Blusa PRI azul claro M','Blusa PRI azul claro G']}
  ];
  S.CAT=CAT;
  /* clientes: os das comandas no fluxo (triagem e expedição) + outros do cadastro */
  var CL=['Hospital Samaritano']; (window.CRM_T||[]).concat(window.CRM_X||[]).forEach(function(o){ if(CL.indexOf(o.c)<0) CL.push(o.c); });
  S.CLIENTES=CL.sort(function(a,b){ return a.localeCompare(b,'pt-BR'); });

  /* números do Inventory por cliente e produto (simulados, sempre os mesmos para o mesmo cliente) */
  function h(s){ var x=0; for(var i=0;i<s.length;i++) x=(x*31+s.charCodeAt(i))%100003; return x; }
  S.produtos=function(cli){
    var out=[], base=h(cli);
    CAT.forEach(function(c){ c.p.forEach(function(nome,i){
      var k=h(cli+nome), crit=20+(k%250), merc=crit+60+(k%520), sug=(k%7===0)?0:Math.max(1,Math.round(crit*(0.05+((base+i)%9)/100))), med=Math.max(0,sug+((k%5)-2));
      out.push({id:c.id+'-'+i, cat:c.id, nome:nome, crit:crit, d24:1+(k%30), merc:merc, sug:sug, saldo:merc-sug, media:med, est:(sug&&k%4===1)?Math.floor(sug/2):merc});  /* est: o que tem no estoque agora (nem sempre cobre a sugestão) */
    }); });
    return out;
  };

  /* separações: guardadas na sessão do protótipo */
  var KEY='gao_crm_sep_v2';
  function seed(){
    var d=function(s){ return new Date(s).getTime(); };
    return [
      {id:'S1042',cli:'CDS',dt:d('2026-12-18T08:40'),gai:3,q:{'pro-1':40,'pro-2':38,'pac-3':18,'pac-4':14},st:'pronta'},
      {id:'S1043',cli:'Golden Tulip',dt:d('2026-12-22T07:55'),gai:4,q:{'hot-0':62,'hot-1':48,'pac-3':40,'pac-4':35},st:'pronta'},
      {id:'S1039',cli:'HEAPA',dt:d('2026-12-17T15:10'),gai:6,q:{'cir-0':60,'cir-2':44,'hot-0':120,'hot-1':80,'pac-0':52},st:'expedida',com:38877},
      {id:'S1040',cli:'Holiday Inn',dt:d('2026-12-17T16:20'),gai:2,q:{'hot-0':30,'pac-3':22},st:'cancelada'},
      {id:'S1044',cli:'HMAP',dt:d('2026-12-22T09:10'),gai:3,q:{'cir-0':30,'cir-1':24,'pac-0':40,'pac-3':20},st:'expedida',com:38912},
      {id:'S1041',cli:'SJ Hotel',dt:d('2026-12-18T07:30'),gai:3,q:{'hot-0':44,'hot-1':30,'pac-3':26},st:'expedida',com:38893}
    ];
  }
  S.todas=function(){ try{ var v=JSON.parse(sessionStorage.getItem(KEY)||'null'); if(v) return v; }catch(e){} var s=seed(); S.grava(s); return s; };
  S.grava=function(L){ try{ sessionStorage.setItem(KEY,JSON.stringify(L)); }catch(e){} };
  S.get=function(id){ return S.todas().filter(function(x){ return x.id===id; })[0]; };
  S.nova=function(o){ var L=S.todas(), n=L.reduce(function(m,x){ return Math.max(m,+x.id.slice(1)||0); },1000)+1; o.id='S'+n; L.unshift(o); S.grava(L); return o; };
  S.muda=function(id,f){ var L=S.todas(); L.forEach(function(x){ if(x.id===id) f(x); }); S.grava(L); };
  S.pecas=function(s){ var t=0; for(var k in s.q) t+=s.q[k]; return t; };
  S.nProd=function(s){ return Object.keys(s.q).filter(function(k){ return s.q[k]>0; }).length; };
  /* gaiolas prontas do cliente: a separação pronta mais antiga */
  /* com n: a separação ligada àquela comanda; sem n (ou separação antiga sem comanda): a pronta mais antiga do cliente */
  S.pronta=function(cli,n){ var L=S.todas().filter(function(x){ return x.cli===cli && x.st==='pronta'; }).sort(function(a,b){ return a.dt-b.dt; });
    if(n==null) return L[0]; return L.filter(function(x){ return x.com===n; })[0]; };
  S.STATUS={pronta:['Gaiolas prontas','info'],expedida:['Expedida','ok'],cancelada:['Cancelada','plain']};
  S.badge=function(st){ var b=S.STATUS[st]; return '<span class="gk-badge gk-badge-plain'+(b[1]!=='plain'?' gk-badge-'+b[1]:'')+'">'+b[0]+'</span>'; };
  window.CRM_SEP=S;
})();
