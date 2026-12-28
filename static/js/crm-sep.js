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
  /* descrição do produto, como no Inventory: tamanho – cor */
  var DESC={'Campo cirúrgico 1,50 x 1,50':'1,50 x 1,50 – Verde','Campo cirúrgico 0,90 x 0,90':'0,90 x 0,90 – Verde','Avental cirúrgico G':'G – Azul','Avental cirúrgico GG':'GG – Azul',
    'Lençol hospitalar':'1,60 x 2,40 – Branco','Fronha hospitalar':'0,50 x 0,70 – Branco','Cobertor hospitalar':'1,50 x 2,20 – Azul',
    'Camisola paciente':'G – Azul','Pijama calça':'G – Azul','Pijama blusa':'G – Azul','Toalha de banho':'0,75 x 1,50 – Branco','Toalha de rosto':'0,50 x 0,70 – Branco'};
  function desc(n){ if(DESC[n]) return DESC[n]; var m=n.match(/PRI (.+) (\S+)$/); if(m) return m[2]+' – '+m[1].charAt(0).toUpperCase()+m[1].slice(1); return ''; }
  /* clientes: os das comandas no fluxo (triagem e expedição) + outros do cadastro */
  var CL=['Hospital Samaritano']; (window.CRM_T||[]).concat(window.CRM_X||[]).forEach(function(o){ if(CL.indexOf(o.c)<0) CL.push(o.c); });
  S.CLIENTES=CL.sort(function(a,b){ return a.localeCompare(b,'pt-BR'); });

  /* números do Inventory por cliente e produto (simulados, sempre os mesmos para o mesmo cliente) */
  function h(s){ var x=0; for(var i=0;i<s.length;i++) x=(x*31+s.charCodeAt(i))%100003; return x; }
  S.produtos=function(cli){
    var out=[], base=h(cli);
    CAT.forEach(function(c){ c.p.forEach(function(nome,i){
      /* área crítica: enxoval sujo do cliente ainda em triagem/lavagem; mercado: limpo e disponível; saldo = mercado − sugestão */
      var k=h(cli+nome), crit=20+(k%250), sug=(k%7===0)?0:Math.max(1,Math.round(crit*(0.05+((base+i)%9)/100))), merc=(sug&&k%5===1)?Math.max(0,sug-1-(k%6)):crit+60+(k%520), med=Math.max(0,sug+((k%5)-2));
      out.push({id:c.id+'-'+i, cat:c.id, nome:nome, desc:desc(nome), crit:crit, d24:(k%4===0)?0:1+(k%30), merc:merc, sug:sug, saldo:merc-sug, media:med, est:merc});
    }); });
    return out;
  };

  /* separações: guardadas na sessão do protótipo */
  /* separações: guardadas na sessão do protótipo. Status: rascunho (vai sendo preenchida ao longo do dia, pode não ter comanda),
     pronta (confirmada: gaiolas prontas, esperando a expedição), expedida, cancelada */
  var KEY='gao_crm_sep_v3';
  function seed(){
    var d=function(s){ return new Date(s).getTime(); }, h0=new Date(); h0.setHours(0,0,0,0); var hj=function(h,m){ return h0.getTime()+h*36e5+m*6e4; };
    return [
      {id:'S1047',cli:'HEAPA',com:null,dt:hj(9,56),upd:hj(9,56),por:'Expedição',gai:0,q:{'hot-0':80,'hot-1':40},st:'rascunho'},
      {id:'S1046',cli:'Hospital Samaritano',com:null,dt:hj(9,52),upd:hj(10,5),por:'Expedição',gai:0,q:{'cir-0':12,'pac-0':30,'pac-3':18},st:'rascunho'},
      {id:'S1045',cli:'Golden Tulip',com:null,dt:hj(8,58),upd:hj(8,58),por:'Expedição',gai:0,q:{'hot-0':40},st:'rascunho'},
      {id:'S1044',cli:'HMAP',com:38912,dt:hj(7,59),upd:hj(9,10),por:'Expedição',gai:3,q:{'cir-0':30,'cir-1':24,'pac-0':40,'pac-3':20},st:'expedida'},
      {id:'S1043',cli:'Golden Tulip',dt:d('2026-12-22T07:55'),upd:d('2026-12-22T16:40'),por:'Expedição',gai:4,q:{'hot-0':62,'hot-1':48,'pac-3':40,'pac-4':35},st:'pronta'},
      {id:'S1042',cli:'CDS',dt:d('2026-12-18T08:40'),upd:d('2026-12-18T17:10'),por:'Expedição',gai:3,q:{'pro-1':40,'pro-2':38,'pac-3':18,'pac-4':14},st:'pronta'},
      {id:'S1041',cli:'SJ Hotel',dt:d('2026-12-18T07:30'),upd:d('2026-12-18T15:30'),por:'Expedição',gai:3,q:{'hot-0':44,'hot-1':30,'pac-3':26},st:'expedida',com:38893},
      {id:'S1040',cli:'Holiday Inn',dt:d('2026-12-17T16:20'),upd:d('2026-12-17T16:45'),por:'Expedição',gai:2,q:{'hot-0':30,'pac-3':22},st:'cancelada'},
      {id:'S1039',cli:'HEAPA',dt:d('2026-12-17T15:10'),upd:d('2026-12-17T18:00'),por:'Expedição',gai:6,q:{'cir-0':60,'cir-2':44,'hot-0':120,'hot-1':80,'pac-0':52},st:'expedida',com:38877}
    ];
  }
  S.todas=function(){ try{ var v=JSON.parse(sessionStorage.getItem(KEY)||'null'); if(v) return v; }catch(e){} var s=seed(); S.grava(s); return s; };
  S.grava=function(L){ try{ sessionStorage.setItem(KEY,JSON.stringify(L)); }catch(e){} };
  S.get=function(id){ return S.todas().filter(function(x){ return x.id===id; })[0]; };
  S.nova=function(o){ var L=S.todas(), n=L.reduce(function(m,x){ return Math.max(m,+x.id.slice(1)||0); },1000)+1; o.id='S'+n; L.unshift(o); S.grava(L); return o; };
  S.exclui=function(id){ S.grava(S.todas().filter(function(x){ return x.id!==id; })); };
  S.muda=function(id,f){ var L=S.todas(); L.forEach(function(x){ if(x.id===id) f(x); }); S.grava(L); };
  S.pecas=function(s){ var t=0; for(var k in s.q) t+=s.q[k]; return t; };
  S.nProd=function(s){ return Object.keys(s.q).filter(function(k){ return s.q[k]>0; }).length; };
  /* gaiolas prontas do cliente: a separação pronta mais antiga */
  /* com n: a separação ligada àquela comanda; sem n (ou separação antiga sem comanda): a pronta mais antiga do cliente */
  S.pronta=function(cli,n){ var L=S.todas().filter(function(x){ return x.cli===cli && x.st==='pronta'; }).sort(function(a,b){ return a.dt-b.dt; });
    if(n==null) return L[0]; return L.filter(function(x){ return x.com===n; })[0]; };
  S.STATUS={rascunho:['Rascunho','warn'],pronta:['Confirmado','info'],expedida:['Expedido','ok'],cancelada:['Cancelado','plain']};
  S.badge=function(st){ var b=S.STATUS[st]; return '<span class="gk-badge gk-badge-plain'+(b[1]!=='plain'?' gk-badge-'+b[1]:'')+'">'+b[0]+'</span>'; };
  /* ---------- resumo da separação: todas as colunas do Inventory + enviado e falta ----------
     linhas: produtos com sugestão ou com peças enviadas; snap guarda os números do momento da confirmação */
  S.linhas=function(cli,q,snap){
    var CN={}; CAT.forEach(function(c){ CN[c.id]=c.nome; });
    return S.produtos(cli).map(function(p){ var x=snap&&snap[p.id]; if(x){ p.crit=x[0]; p.merc=x[1]; p.sug=x[2]; p.saldo=x[1]-x[2]; }
      var e=q[p.id]||0; return {id:p.id,cat:p.cat,catN:CN[p.cat],nome:p.nome,desc:p.desc,crit:p.crit,d24:p.d24,merc:p.merc,sug:p.sug,saldo:p.saldo,env:e,falta:Math.max(0,p.sug-e)}; })
      .filter(function(r){ return r.sug>0||r.env>0; });
  };
  S.snap=function(cli){ var o={}; S.produtos(cli).forEach(function(p){ o[p.id]=[p.crit,p.merc,p.sug]; }); return o; };
  var n0=function(v){ return (+v).toLocaleString('pt-BR'); };
  var pl=function(c,v,neg){ return '<span class="crm-rs-v '+c+(neg?' is-neg':'')+'"><span class="crm-pl">'+(v<0?'−'+n0(-v):n0(v))+'</span></span>'; };
  /* tabela agrupada por categoria; modo 'fal' mostra só o que ficou abaixo da sugestão */
  S.resumoHTML=function(L,modo,feito){  /* feito: separação já confirmada – sem Mercado, "Faltou" */
    var V=modo==='fal'?L.filter(function(r){ return r.falta>0; }):L;
    if(!V.length) return '';
    var g={}, ord=[]; V.forEach(function(r){ if(!g[r.cat]){ g[r.cat]=[]; ord.push(r.cat); } g[r.cat].push(r); });
    var h='<table class="gk-table crm-rs"><thead><tr><th>Produto</th><th class="gk-num">Área crítica</th>'+(feito?'':'<th class="gk-num">Mercado</th>')+'<th class="gk-num">Sugestão</th><th class="gk-num">Saldo</th><th class="gk-num">Enviado</th><th class="gk-num">'+(feito?'Faltou':'Falta')+'</th></tr></thead><tbody>';
    ord.forEach(function(c){ var R=g[c].sort(function(a,b){ return b.falta-a.falta||b.sug-a.sug; }), tf=R.reduce(function(a,r){ return a+r.falta; },0);
      h+='<tr class="crm-rs-g"><td colspan="'+(feito?6:7)+'"><b>'+R[0].catN+'</b><span>'+R.length+(R.length===1?' produto':' produtos')+(tf?(feito?' – faltaram ':' – faltam ')+n0(tf)+(tf===1?' peça':' peças'):'')+'</span></td></tr>';
      R.forEach(function(r){ h+='<tr><td><div class="crm-rs-n"><b>'+r.nome+'</b>'+(r.desc?'<span>'+r.desc+'</span>':'')+'</div></td>'
        +'<td class="gk-num crm-tnum">'+n0(r.crit)+(r.d24?'<small>+'+n0(r.d24)+' em 24 h</small>':'')+'</td>'
        +(feito?'':'<td class="gk-num">'+pl('crm-rs-mer',r.merc)+'</td>')+'<td class="gk-num">'+pl('crm-rs-sug',r.sug)+'</td><td class="gk-num">'+pl('crm-rs-sal',r.saldo,r.saldo<0)+'</td>'
        +'<td class="gk-num crm-tnum crm-rs-env">'+n0(r.env)+'</td><td class="gk-num crm-tnum'+(r.falta?' crm-rs-fal':' crm-rs-ok')+'">'+(r.falta?n0(r.falta):'–')+'</td></tr>'; });
    });
    return h+'</tbody></table>';
  };
  /* separação feita: tudo aberto por categoria – Mercado (fica vermelho quando não dava para atender a sugestão), Sugestão, Enviado, Faltou; q = busca por produto */
  S.feitoHTML=function(L,modo,q){
    var T=(q||'').trim().toLowerCase().split(/\s+/).filter(Boolean), tem=function(r){ var s=(r.nome+' '+(r.desc||'')).toLowerCase(); return T.every(function(w){ return s.indexOf(w)>=0; }); };
    var V=L.filter(function(r){ return (modo==='fal'?r.falta>0:(r.sug||r.env)) && (!T.length||tem(r)); });
    if(!V.length) return '';
    var g={}, ord=[]; V.forEach(function(r){ if(!g[r.cat]){ g[r.cat]=[]; ord.push(r.cat); } g[r.cat].push(r); });
    var h='<table class="gk-table crm-rs crm-rs-feito"><thead><tr><th>Produto</th><th class="gk-num">Mercado</th><th class="gk-num">Sugestão</th><th class="gk-num">Enviado</th><th class="gk-num">Faltou</th></tr></thead><tbody>';
    ord.forEach(function(c){ var R=g[c].sort(function(a,b){ return b.falta-a.falta||b.sug-a.sug; }), tf=R.reduce(function(a,r){ return a+r.falta; },0);
      h+='<tr class="crm-rs-g"><td colspan="5"><b>'+R[0].catN+'</b><span>'+R.length+(R.length===1?' produto':' produtos')+(tf?' – faltaram '+n0(tf)+(tf===1?' peça':' peças'):'')+'</span></td></tr>';
      R.forEach(function(r){ h+='<tr><td><div class="crm-rs-n"><b>'+r.nome+'</b>'+(r.desc?'<span>'+r.desc+'</span>':'')+'</div></td>'
        +'<td class="gk-num">'+pl('crm-rs-mer',r.merc,r.merc<r.sug)+'</td><td class="gk-num">'+pl('crm-rs-sug',r.sug)+'</td>'
        +'<td class="gk-num crm-tnum crm-rs-env">'+n0(r.env)+'</td><td class="gk-num crm-tnum'+(r.falta?' crm-rs-fal':' crm-rs-ok')+'">'+(r.falta?n0(r.falta):'–')+'</td></tr>'; });
    });
    return h+'</tbody></table>';
  };
  /* faltantes para agir (modal de confirmar): o que falta e se ainda tem no mercado para ir buscar; aberto, por categoria */
  S.falHTML=function(L){
    var V=L.filter(function(r){ return r.falta>0; }); if(!V.length) return '';
    var g={}, ord=[]; V.forEach(function(r){ if(!g[r.cat]){ g[r.cat]=[]; ord.push(r.cat); } g[r.cat].push(r); });
    var disp=function(r){ return Math.max(0,Math.min(r.falta,r.merc-r.env)); };
    var mer=function(r){ var d=disp(r); return d>=r.falta?'<span class="crm-fx-ok">Tem no mercado</span>':(d>0?'<span class="crm-fx-pa">Só '+n0(d)+' no mercado</span>':'<span class="crm-fx-no">Sem estoque</span>'); };
    return '<table class="gk-table is-light crm-fx"><thead><tr><th>Produto</th><th class="gk-num">Falta</th><th>Mercado</th></tr></thead><tbody>'
      +ord.map(function(c){ var R=g[c].sort(function(a,b){ return disp(b)-disp(a)||b.falta-a.falta; }), tf=R.reduce(function(a,r){ return a+r.falta; },0);
        return '<tr class="crm-fx-g"><td colspan="3"><b>'+R[0].catN+'</b><span>'+n0(tf)+(tf===1?' peça':' peças')+'</span></td></tr>'
          +R.map(function(r){ return '<tr><td><span class="crm-ct-pn" style="padding:0">'+r.nome+(r.desc?'<span>'+r.desc+'</span>':'')+'</span></td><td class="gk-num crm-tnum crm-fx-f">'+n0(r.falta)+'</td><td>'+mer(r)+'</td></tr>'; }).join('');
      }).join('')+'</tbody></table>';
  };
  /* resumo em cards: quanto falta, quanto dá para buscar no mercado e quanto está sem estoque */
  S.falCards=function(L){
    var F=L.filter(function(r){ return r.falta>0; }), d=function(r){ return Math.max(0,Math.min(r.falta,r.merc-r.env)); };
    var tf=F.reduce(function(a,r){ return a+r.falta; },0), td=F.reduce(function(a,r){ return a+d(r); },0), pd=F.filter(function(r){ return d(r)>0; }).length, ps=F.filter(function(r){ return d(r)<r.falta; }).length;
    var pc=function(v){ return n0(v)+(v===1?' peça':' peças'); }, pr=function(v){ return v+(v===1?' produto':' produtos'); };
    return '<div class="crm-fc"><div class="crm-fc-i"><span>Faltam</span><b class="crm-fc-bad">'+pc(tf)+'</b><small>'+pr(F.length)+'</small></div>'
      +'<div class="crm-fc-i"><span>Tem no mercado</span><b class="crm-fc-ok">'+pc(td)+'</b><small>'+pr(pd)+'</small></div>'
      +'<div class="crm-fc-i"><span>Sem estoque</span><b>'+pc(tf-td)+'</b><small>'+pr(ps)+'</small></div></div>';
  };
  S.falDisp=function(L){ return L.reduce(function(a,r){ return a+(r.falta>0?Math.max(0,Math.min(r.falta,r.merc-r.env)):0); },0); };
  /* tabela por categoria (visão macro): a linha da categoria traz os totais e abre pelo chevron os produtos, nas mesmas colunas.
     modo 'fal' = só o que faltou; feito = separação já confirmada ("Faltou") */
  S.catHTML=function(L,modo,feito){
    var V=modo==='fal'?L.filter(function(r){ return r.falta>0; }):L.filter(function(r){ return r.sug||r.env; });
    if(!V.length) return '';
    var g={}, ord=[]; V.forEach(function(r){ if(!g[r.cat]){ g[r.cat]={n:r.catN,R:[]}; ord.push(r.cat); } g[r.cat].R.push(r); });
    var sm=function(R,k){ return R.reduce(function(a,r){ return a+r[k]; },0); };
    var fc=function(v){ return v?'<td class="gk-num crm-tnum crm-ct-fal">'+n0(v)+'</td>':'<td class="gk-num crm-ct-ok">–</td>'; };
    return '<table class="gk-table is-light crm-ct"><thead><tr><th>Categoria</th><th class="gk-num">Sugestão</th><th class="gk-num">Enviado</th><th class="gk-num">'+(feito?'Faltou':'Falta')+'</th></tr></thead><tbody>'
      +ord.map(function(c){ var R=g[c].R.sort(function(a,b){ return b.falta-a.falta||b.sug-a.sug; });
        return '<tr class="crm-ct-c" data-g="'+c+'" aria-expanded="false"><td><span class="crm-ct-n"><i data-lucide="chevron-right" class="gk-ic"></i><b>'+g[c].n+'</b><span>'+R.length+(R.length===1?' produto':' produtos')+'</span></span></td>'
          +'<td class="gk-num crm-tnum">'+n0(sm(R,'sug'))+'</td><td class="gk-num crm-tnum">'+n0(sm(R,'env'))+'</td>'+fc(sm(R,'falta'))+'</tr>'
          +R.map(function(r){ return '<tr class="crm-ct-p" data-p="'+c+'" hidden><td><span class="crm-ct-pn">'+r.nome+(r.desc?'<span>'+r.desc+'</span>':'')+'</span></td><td class="gk-num crm-tnum">'+n0(r.sug)+'</td><td class="gk-num crm-tnum">'+n0(r.env)+'</td>'+fc(r.falta)+'</tr>'; }).join('');
      }).join('')+'</tbody></table>';
  };
  S.catBind=function(el){ el.addEventListener('click',function(e){ var r=e.target.closest('.crm-ct-c'); if(!r) return;
    var o=r.getAttribute('aria-expanded')!=='true'; r.setAttribute('aria-expanded',o);
    Array.prototype.forEach.call(el.querySelectorAll('[data-p="'+r.getAttribute('data-g')+'"]'),function(p){ p.hidden=!o; }); }); };
  window.CRM_SEP=S;
})();
