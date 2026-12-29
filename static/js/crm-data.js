/* dados de exemplo da fila de conferência; t = data e hora em que a comanda chegou à GAO */
window.CRM_Q=[
    {n:38273,c:'Clarion / Transamerica',r:'hotel',t:new Date('2026-06-06T17:16').getTime(),p:316.20,q:3},
    {n:38295,c:'HMIAB',r:'rioverde',t:new Date('2026-06-07T10:16').getTime(),p:750.30,q:0},
    {n:38394,c:'HMIAB',r:'rioverde',t:new Date('2026-06-10T19:16').getTime(),p:0,q:4},
    {n:38685,c:'Instituto – IOG',r:'hospitalar',t:new Date('2026-06-21T21:16').getTime(),p:0,q:6},
    {n:38964,c:'HMIAB',r:'rioverde',t:new Date('2026-07-02T17:16').getTime(),p:0,q:5},
    {n:39074,c:'HMIAB',r:'rioverde',t:new Date('2026-07-06T16:16').getTime(),p:0,q:5},
    {n:38310,c:'Golden Tulip',r:'hotel',t:new Date('2026-06-07T22:32').getTime(),p:0,q:0},
    {n:38340,c:'Hospital Albert Einstein',r:'hospitalar',t:new Date('2026-06-08T23:05').getTime(),p:0,q:0},
    {n:38366,c:'Nossa S de Lourdes',r:'hospitalar',t:new Date('2026-06-09T20:21').getTime(),p:0,q:0},
    {n:38412,c:'HMIAB',r:'rioverde',t:new Date('2026-06-11T11:43').getTime(),p:0,q:0},
    {n:38455,c:'Ortopédico – HOG',r:'hospitalar',t:new Date('2026-06-13T03:01').getTime(),p:0,q:0},
    {n:38498,c:'MNSL',r:'montesbelos',t:new Date('2026-06-14T18:19').getTime(),p:0,q:0},
    {n:38530,c:'CRER',r:'hospitalar',t:new Date('2026-06-15T23:34').getTime(),p:0,q:0},
    {n:38577,c:'Hospital Nossa Senhora do Carmo',r:'hospitalar',t:new Date('2026-06-17T18:32').getTime(),p:0,q:0},
    {n:38610,c:'GAO Assistencia Audita',r:'gao',t:new Date('2026-06-19T00:42').getTime(),p:0,q:0},
    {n:38652,c:'Holiday Inn',r:'hotel',t:new Date('2026-06-20T15:06').getTime(),p:0,q:0},
    {n:38720,c:'CRER',r:'hospitalar',t:new Date('2026-06-23T05:52').getTime(),p:0,q:0},
    {n:38788,c:'HMIAB',r:'rioverde',t:new Date('2026-06-25T21:15').getTime(),p:0,q:0},
    {n:38830,c:'HMIAB',r:'rioverde',t:new Date('2026-06-27T12:23').getTime(),p:0,q:0},
    {n:38902,c:'CRER',r:'hospitalar',t:new Date('2026-06-30T07:29').getTime(),p:0,q:0},
    {n:38948,c:'HEJ – Hospital Estadual de Jataí',r:'hospitalar',t:new Date('2026-07-02T02:21').getTime(),p:0,q:0},
    {n:39010,c:'HMAP',r:'interativa',t:new Date('2026-07-04T08:59').getTime(),p:0,q:0},
    {n:39042,c:'Instituto – IOG',r:'hospitalar',t:new Date('2026-07-05T12:37').getTime(),p:0,q:0},
    {n:39060,c:'Holiday Inn',r:'hotel',t:new Date('2026-07-06T04:10').getTime(),p:0,q:0}
];
window.CRM_Q.sort(function(a,b){ return a.t-b.t; });

/* fila da triagem: comandas com conferência realizada; t = quando a conferência foi finalizada, p = peso conferido, v = volumes, lx = contrato com controle de lixo */
window.CRM_T=[
    {n:38963,c:'Clínica CRI',r:'itumbiara',t:new Date('2026-12-15T07:12').getTime(),p:41.20,v:1,lx:true},
    {n:39083,c:'Ibis Styles Goiânia',r:'hotel',t:new Date('2026-12-15T09:40').getTime(),p:308.70,v:3,lx:false},
    {n:39084,c:'Golden Tulip',r:'hotel',t:new Date('2026-12-15T09:52').getTime(),p:191.10,v:2,lx:false},
    {n:39085,c:'SJ Hotel',r:'hotel',t:new Date('2026-12-15T10:31').getTime(),p:451.00,v:4,lx:false},
    {n:39087,c:'Allegro Hotel',r:'hotel',t:new Date('2026-12-15T10:44').getTime(),p:117.50,v:1,lx:false},
    {n:39086,c:'Holiday Inn',r:'hotel',t:new Date('2026-12-15T10:58').getTime(),p:261.20,v:3,lx:false},
    {n:39089,c:'HEAPA',r:'hospitalar',t:new Date('2026-12-15T11:20').getTime(),p:1117.60,v:11,lx:true},
    {n:39090,c:'HMAP',r:'hospitalar',t:new Date('2026-12-15T11:35').getTime(),p:953.00,v:8,lx:true},
    {n:39081,c:'Clarion / Transamerica',r:'hotel',t:new Date('2026-12-15T13:05').getTime(),p:331.00,v:3,lx:false},
    {n:39094,c:'Hospital Albert Einstein',r:'hospitalar',t:new Date('2026-12-15T13:47').getTime(),p:330.80,v:4,lx:false},
    {n:39093,c:'Le Jardin',r:'hotel',t:new Date('2026-12-15T15:22').getTime(),p:402.10,v:4,lx:false},
    {n:37369,c:'HMIAB',r:'rioverde',t:new Date('2026-12-16T07:18').getTime(),p:266.00,v:11,lx:true},
    {n:39088,c:'Ortopédico – HOG',r:'hospitalar',t:new Date('2026-12-16T09:26').getTime(),p:28.00,v:5,lx:true}
];
window.CRM_T.sort(function(a,b){ return a.t-b.t; });
/* itens do contrato de cada cliente da triagem (protótipo: hospital ou hotel; Clínica CRI e Allegro Hotel têm um item só) */
(function(){
  var HOSP=['Cirúrgico','Privativo','Capote','Lençol Hospitalar Leve','Lençol Hospitalar Pesado','Fronha','Cobertor','Piso','Industrial Branco','Industrial Colorido','Traçado Branco'];
  var HOTEL=['Toalha','Toalha Preta','Lençol Hotel','Fronha','Duvet','Manta Piquet','Piso','Enxoval Variado','Degoma','Cobertor'];
  window.CRM_T.forEach(function(x){ x.it = (x.c==='Clínica CRI'||x.c==='Allegro Hotel') ? ['Enxoval Variado'] : (x.r==='hotel' ? HOTEL : HOSP); });
})();

/* fila da expedição: comandas com triagem finalizada; t = quando a triagem foi finalizada, p = peso triado, it = itens do contrato */
window.CRM_X=[
    {n:38053,c:'CDS',r:'gao',t:new Date('2026-12-16T08:59').getTime(),p:113.90,qc:0,qd:0,it:['Higienização de enxoval'],
      w0:[{eq:'Alpha Diurno',tr:'Gaiola 32 kg',rc:'Higienização de enxoval',b:80,t:new Date('2026-12-18T09:23').getTime()},{eq:'Alpha Diurno',tr:'Gaiola 32 kg',rc:'Higienização de enxoval',b:80,t:new Date('2026-12-18T11:58').getTime()}]},
    {n:38583,c:'CDS',r:'gao',t:new Date('2026-12-16T09:40').getTime(),p:136.00,it:['Higienização de enxoval']},
    {n:38716,c:'Golden Tulip',r:'hotel',t:new Date('2026-12-16T10:12').getTime(),p:302.40,qc:4,qd:4,it:['Higienização de enxoval','Edredom']},
    {n:38760,c:'Ibis Styles Goiânia',r:'hotel',t:new Date('2026-12-16T11:05').getTime(),p:93.76,qc:2,qd:2,it:['Higienização de enxoval','Edredom']},
    {n:38784,c:'HMAP',r:'hospitalar',t:new Date('2026-12-16T13:30').getTime(),p:512.30,it:['Higienização de enxoval']},
    {n:38814,c:'Instituto – IOG',r:'hospitalar',t:new Date('2026-12-16T15:18').getTime(),p:221.60,it:['Higienização de enxoval']},
    {n:38851,c:'Holiday Inn',r:'hotel',t:new Date('2026-12-16T17:42').getTime(),p:268.90,it:['Higienização de enxoval','Edredom']},
    {n:38877,c:'HEAPA',r:'hospitalar',t:new Date('2026-12-17T07:55').getTime(),p:1084.20,it:['Higienização de enxoval']},
    {n:38893,c:'SJ Hotel',r:'hotel',t:new Date('2026-12-17T09:21').getTime(),p:447.10,it:['Higienização de enxoval','Edredom']},
    {n:38910,c:'Clínica CRI',r:'itumbiara',t:new Date('2026-12-17T10:48').getTime(),p:40.60,it:['Higienização de enxoval']},
    {n:38925,c:'HMIAB',r:'rioverde',t:new Date('2026-12-17T14:06').getTime(),p:258.30,it:['Higienização de enxoval']},
    {n:38941,c:'Allegro Hotel',r:'hotel',t:new Date('2026-12-17T16:33').getTime(),p:115.80,it:['Higienização de enxoval','Edredom']}
];
window.CRM_X.sort(function(a,b){ return a.t-b.t; });

/* ===== Produtividade p/ Equipe (nomes fictícios) ===== */
/* equipes: turno D = diurno 07:00–19:00, N = noturno 19:00–07:00 (atravessa a meia-noite) */
window.CRM_EQ=[
  {id:'alpha', nome:'Alpha Diurno', lider:'Luciene Pereira Souza', t:'D'},
  {id:'fenix', nome:'Fênix Diurno', lider:'Julio Cesar Santos Zoccoli Junior', t:'D'},
  {id:'aguia', nome:'Águia Noturno', lider:'Rogério Alves', t:'N'},
  {id:'lobo',  nome:'Lobo Noturno',  lider:'Rogério Alves', t:'N'}
];
/* pessoas do cadastro: equipe, área fixa (S = área suja, L = área limpa) e intervalo (min) vindo do cadastro */
window.CRM_PES=(function(){
  var N={
    alpha:['Ana Beatriz Lopes','Bruno Henrique Dias','Camila Ferreira','Daniela Rocha','Eduardo Nunes','Fabiana Teixeira','Gabriel Martins','Helena Barros','Igor Santana','Juliana Pires','Karen Matos','Lucas Prado','Márcia Vieira','Natália Gomes'],
    fenix:['Adriana Campos','Bianca Ribeiro','Carlos Eduardo Reis','Denise Araújo','Elaine Batista','Fernando Lima','Gisele Cardoso','Heitor Monteiro','Isabela Freitas','Jéssica Moraes','Leandro Castro','Mariana Duarte','Otávio Pacheco'],
    aguia:['Alessandra Brito','Cláudio Mendes','Débora Silveira','Everton Paiva','Flávia Coutinho','Gustavo Rezende','Ingrid Sales','João Pedro Farias','Larissa Neves','Marcelo Tavares','Priscila Andrade'],
    lobo:['Amanda Correia','Caio Fonseca','Diego Assis','Érica Lacerda','Francisco Melo','Giovana Pinto','Hugo Damasceno','Jaqueline Rangel','Kleber Siqueira','Mônica Valente','Rafael Quintela']
  }, out=[];
  /* horário de cada pessoa: a maioria entra no começo do turno, algumas 2 h depois (ex.: 09:00 no diurno); intervalo de 1h20, 1h40 ou 1h */
  Object.keys(N).forEach(function(eq){ N[eq].forEach(function(n,i){ out.push({id:eq+'-'+i, nome:n, eq:eq, area:(i%5===0||i%5===3)?'L':'S', int:[80,100,60][i%3], tarde:(i%4===2)}); }); });
  return out;
})();
/* turnos já lançados (dia do plantão = dia em que o turno começa): os dias passados estão todos finalizados;
   o de hoje é o único em andamento (os kg dele saem do período, até agora) */
window.CRM_TURNOS=(function(){
  var out=[], k=0, base=new Date('2026-12-10T00:00');
  for(var d=0; d<8; d++){
    var dia=new Date(base.getTime()+d*86400000), ds=dia.getFullYear()+'-'+('0'+(dia.getMonth()+1)).slice(-2)+'-'+('0'+dia.getDate()).slice(-2);
    var eqD=d%2?'fenix':'alpha', eqN=d%2?'lobo':'aguia', r=function(a,b){ k++; return +(a+((k*7919)%1000)/1000*(b-a)).toFixed(2); };
    /* triado um pouco abaixo do conferido e expedido um pouco abaixo do triado */
    var cD=r(9800,14200), tD=+(cD*r(0.90,0.97)).toFixed(2), cN=r(3900,7100), tN=+(cN*r(0.86,0.95)).toFixed(2);
    out.push({id:ds+'-D', dia:ds, eq:eqD, t:'D', conf:cD, tri:tD, exp:+(tD*r(0.88,0.97)).toFixed(2), fin:true});
    out.push({id:ds+'-N', dia:ds, eq:eqN, t:'N', conf:cN, tri:tN, exp:+(tN*r(0.85,0.96)).toFixed(2), fin:true});
  }
  out.push({id:'2026-12-18-D', dia:'2026-12-18', eq:'alpha', t:'D', fin:false});
  return out.reverse();
})();

/* linha do tempo da comanda (mesmo padrão em todas as telas): cada etapa mostra quem fez e quando (dd/mm/aaaa hh:mm).
   F = [[status, quem, quando], ...]; agora = índice da etapa em andamento (quem iniciou e desde quando) */
window.CRM_TL=function(F,agora){
  var z=function(x){ return (x<10?'0':'')+x; };
  var dt=function(t){ var d=new Date(t); return z(d.getDate())+'/'+z(d.getMonth()+1)+'/'+d.getFullYear()+' '+z(d.getHours())+':'+z(d.getMinutes()); };
  var esc=function(s){ return String(s).replace(/[&<>"]/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); };
  var L=F.slice(); if(!L.some(function(s){ return s[0]==='Liberado para Transporte'; })) L.push(['Liberado para Transporte']);
  return '<ol class="gk-flows crm-tl2">'+L.map(function(s,i){
    var c=i===agora?'is-now':(i<agora&&s[2]?'is-done':'is-todo');
    var quem=s[1]&&s[1]!=='em andamento'&&s[1]!=='—'?s[1]:'';
    return '<li class="gk-flow '+c+'"><span class="gk-flow-ic">'+(c==='is-done'?'<i data-lucide="check" class="gk-ic"></i>':'')+'</span>'
      +'<div class="gk-flow-b"><div><b>'+s[0]+(c==='is-now'?'<span class="gk-badge gk-badge-info crm-tl2-bd">Em andamento</span>':'')+'</b>'
      +(c!=='is-todo'&&(quem||s[2])?'<span class="crm-tl2-m">'+(quem?'<span class="crm-tl2-q">'+esc(quem)+'</span>':'')+(quem&&s[2]?' – ':'')+(s[2]?'<span class="crm-tl2-d">'+dt(s[2])+'</span>':'')+'</span>':'')
      +'</div></div></li>';
  }).join('')+'</ol>';
};

/* Controle de Qualidade: comandas já expedidas (em trânsito ou entregues). Pode ser feito pela GAO ou pelo cliente (login de cliente) */
window.CRM_QC=[
    {n:38912,c:'HMAP',r:'hospitalar',t:new Date('2026-12-27T09:10').getTime(),p:212.40,st:'entregue'},
    {n:38898,c:'HEAPA',r:'hospitalar',t:new Date('2026-12-27T08:40').getTime(),p:486.30,st:'entregue'},
    {n:38905,c:'Hospital Samaritano',r:'hospitalar',t:new Date('2026-12-27T10:22').getTime(),p:318.30,st:'transito'},
    {n:38053,c:'CDS',r:'gao',t:new Date('2026-12-26T14:44').getTime(),p:179.52,st:'entregue'},
    {n:38877,c:'HEAPA',r:'hospitalar',t:new Date('2026-12-26T18:00').getTime(),p:609.10,st:'entregue'},
    {n:38861,c:'Golden Tulip',r:'hotel',t:new Date('2026-12-26T11:05').getTime(),p:191.10,st:'entregue'},
    {n:38870,c:'Allegro Hotel',r:'hotel',t:new Date('2026-12-26T16:30').getTime(),p:117.50,st:'transito'},
    {n:38842,c:'SJ Hotel',r:'hotel',t:new Date('2026-12-25T15:12').getTime(),p:451.00,st:'entregue'},
    {n:38830,c:'Ibis Styles Goiânia',r:'hotel',t:new Date('2026-12-25T10:40').getTime(),p:308.70,st:'entregue'},
    {n:38815,c:'Clínica CRI',r:'itumbiara',t:new Date('2026-12-24T09:12').getTime(),p:41.20,st:'entregue'},
    {n:38808,c:'Hospital Santa Helena',r:'hospitalar',t:new Date('2026-12-24T08:20').getTime(),p:433.40,st:'entregue'},
    {n:38799,c:'Materno Infantil',r:'hospitalar',t:new Date('2026-12-23T17:45').getTime(),p:609.10,st:'entregue'},
    {n:38791,c:'Laticínio Bom Leite',r:'laticinio',t:new Date('2026-12-23T13:05').getTime(),p:96.80,st:'entregue'},
    {n:38780,c:'Hospital Rio Verde',r:'rioverde',t:new Date('2026-12-23T07:50').getTime(),p:254.60,st:'entregue'}
];
/* relave marcado na Conferência (auditoria): só em algumas comandas */
window.CRM_QC.forEach(function(x){ x.pm=x.n%3===0?+(8+(x.n%29)*0.85).toFixed(2):0; });

/* controles de qualidade por cliente (não dependem de comanda) */
(function(){
  var KEY='gao_crm_qcc', H=3600000, D=86400000;
  function seed(){ return [];
    var h=new Date(); h.setHours(9,0,0,0); var t=h.getTime();
    return [
      {id:1,c:'CDS',t:t+40*60000,fim:false,obs:'',L:[{k:'rel',m:'Sangue',v:3.40,t:t+50*60000},{k:'rel',m:'Cirúrgico sangue',v:1.85,t:t+55*60000},{k:'oco',m:'Avaria',v:0.80,t:t+62*60000}]},
      {id:2,c:'HMAP',t:t-D+5*H,fim:true,obs:'',L:[{k:'rel',m:'Mancha permanente',v:6.20,t:t-D+5*H},{k:'rel',m:'Resíduos',v:2.15,t:t-D+5.2*H}]},
      {id:3,c:'HEAPA',t:t-D+2*H,fim:true,obs:'Enxoval do centro cirúrgico com cola e fita',L:[{k:'rel',m:'Sangue',v:9.80,t:t-D+2*H},{k:'rel',m:'Devolução cola e fita cirúrgico',v:3.10,t:t-D+2.3*H},{k:'oco',m:'Peças de outro hospital',v:1.40,t:t-D+2.5*H}]},
      {id:4,c:'Hospital Samaritano',t:t-2*D+6*H,fim:true,obs:'',L:[{k:'rel',m:'Amarelada',v:4.60,t:t-2*D+6*H}]},
      {id:5,c:'Golden Tulip',t:t-2*D+3*H,fim:true,obs:'',L:[{k:'rel',m:'Óleo',v:2.30,t:t-2*D+3*H},{k:'rel',m:'Passadoria',v:5.00,t:t-2*D+3.1*H},{k:'oco',m:'Peças de outros hotéis',v:0.90,t:t-2*D+3.2*H}]}
    ];
  }
  var Q={
    todos:function(){ var L=null; try{ L=JSON.parse(sessionStorage.getItem(KEY)||'null'); }catch(e){} if(!L){ L=seed(); Q.grava(L); } return L; },
    grava:function(L){ try{ sessionStorage.setItem(KEY,JSON.stringify(L)); }catch(e){} },
    get:function(id){ return Q.todos().filter(function(x){ return x.id===id; })[0]||null; },
    muda:function(id,fn){ var L=Q.todos(); L.forEach(function(x){ if(x.id===id) fn(x); }); Q.grava(L); },
    abre:function(cli){ var L=Q.todos(), x=L.filter(function(c){ return c.c===cli && !c.fim; })[0];
      if(!x){ x={id:L.reduce(function(a,c){ return Math.max(a,c.id); },0)+1,c:cli,t:Date.now(),fim:false,obs:'',L:[]}; L.push(x); Q.grava(L); } return x; },
    soma:function(x,k){ return x.L.filter(function(l){ return l.k===k; }).reduce(function(a,l){ return a+l.v; },0); }
  };
  window.CRM_QCC=Q;
})();

/* ocorrências por comanda (Controle de Qualidade); as de destino Relavar entram no relave do dia */
(function(){
  var P='gao_crm_oco_';
  var O={
    get:function(n){ var S=null; try{ S=JSON.parse(sessionStorage.getItem(P+n)||'null'); }catch(e){} return S||{obs:'',L:[]}; },
    grava:function(n,S){ try{ sessionStorage.setItem(P+n,JSON.stringify(S)); }catch(e){} },
    /* ocorrências de hoje que vão para relave, de todas as comandas */
    relaveHoje:function(){ var out=[], d0=new Date(); d0.setHours(0,0,0,0);
      for(var i=0;i<sessionStorage.length;i++){ var k=sessionStorage.key(i); if(k.indexOf(P)!==0) continue; var n=+k.slice(P.length), S=O.get(n), c=(window.CRM_QC.filter(function(x){ return x.n===n; })[0]||{}).c||'';
        S.L.forEach(function(l){ if(l.d==='Relavar' && l.t>=d0.getTime()) out.push({n:n,c:c,m:l.m,v:l.v,t:l.t}); }); }
      return out.sort(function(a,b){ return b.t-a.t; }); }
  };
  window.CRM_OCO=O;
})();
