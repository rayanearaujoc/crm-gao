/* GAO CRM — Produtividade p/ Equipe: regras comuns à lista e à página do turno (protótipo, estado em sessionStorage).
   Kg por pessoa-hora (conferido nos lançamentos reais do CRM):
     geral      = kg expedido ÷ horas trabalhadas (todas as áreas)
     área limpa = kg expedido ÷ horas trabalhadas na área limpa
     área suja  = kg triado   ÷ horas trabalhadas na área suja */
(function(){
  var P=window.CRM_PROD={};
  var EQ={}; window.CRM_EQ.forEach(function(e){ EQ[e.id]=e; });
  var PES={}; window.CRM_PES.forEach(function(p){ PES[p.id]=p; });
  P.eq=function(id){ return EQ[id]; };
  P.pes=function(id){ return PES[id]; };
  P.HOR={D:['07:00','19:00'], N:['19:00','07:00']};
  P.turnoLabel=function(t){ return t==='N'?'Noturno':'Diurno'; };

  var load=function(k,d){ try{ var v=JSON.parse(sessionStorage.getItem(k)||'null'); return v==null?d:v; }catch(e){ return d; } };
  var store=function(k,v){ try{ sessionStorage.setItem(k,JSON.stringify(v)); }catch(e){} };

  /* turnos: os de exemplo + os criados no protótipo */
  /* cada lançamento tem início e fim (data e hora); por padrão o dia inteiro, 00:00 às 23:59 */
  var norm=function(t){ var c={}; for(var k in t) c[k]=t[k]; if(!c.ini){ var h=P.HOR[c.t]||['00:00','23:59'], d2=c.dia; if(h[1]<h[0]){ var x=new Date(c.dia+'T12:00'); x.setDate(x.getDate()+1); d2=x.getFullYear()+'-'+('0'+(x.getMonth()+1)).slice(-2)+'-'+('0'+x.getDate()).slice(-2); } c.ini=c.dia+'T'+h[0]; c.fim=d2+'T'+h[1]; } c.ini0=c.ini; c.fim0=c.fim; return c; };
  /* edições e exclusões dos lançamentos ficam guardadas à parte (protótipo) */
  P.turnos=function(){ var ed=load('gao_crm_turnos_ed',{}), del=load('gao_crm_turnos_del',[]);
    return load('gao_crm_turnos_new',[]).concat(window.CRM_TURNOS).map(norm)
      .filter(function(t){ return del.indexOf(t.id)<0; })
      .map(function(t){ var e=ed[t.id]; if(!e) return t; var c={}; for(var k in t) c[k]=t[k]; for(var k2 in e) c[k2]=e[k2]; return c; }); };
  P.editar=function(id,d){ var ed=load('gao_crm_turnos_ed',{}); ed[id]=d; store('gao_crm_turnos_ed',ed); };
  P.excluir=function(id){ var del=load('gao_crm_turnos_del',[]); del.push(id); store('gao_crm_turnos_del',del); };
  P.turno=function(id){ return P.turnos().filter(function(t){ return t.id===id; })[0]; };
  P.criar=function(t){ var l=load('gao_crm_turnos_new',[]); l.unshift(t); store('gao_crm_turnos_new',l); };

  /* estado do turno: ajustes da líder sobre o cadastro (só as exceções) */
  P.estado=function(id){ return load('gao_crm_turno_'+id,{aj:{},rem:[],add:[],fin:null}); };
  P.salvar=function(id,s){ store('gao_crm_turno_'+id,s); };
  /* finalizado é automático: quando o término já passou (ninguém precisa lembrar de marcar) */
  P.finalizado=function(t){ return !!t.fim&&toD(t.fim).getTime()<=AGORA; };

  var min=function(h){ var a=h.split(':'); return (+a[0])*60+(+a[1]); };
  P.somaH=function(hm,n){ var x=(min(hm)+n*60)%1440; return ('0'+Math.floor(x/60)).slice(-2)+':'+('0'+x%60).slice(-2); };
  P.horasMin=function(ent,sai,int){ var d=min(sai)-min(ent); if(d<=0) d+=1440; return Math.max(0,d-int); };
  P.fmtH=function(m){ return Math.floor(m/60)+':'+('0'+(m%60)).slice(-2); };

  /* pessoas do turno, em ordem alfabética: cadastro da equipe − removidas + adicionadas, com os ajustes aplicados */
  P.pessoas=function(t,s){
    s=s||P.estado(t.id); var h=P.HOR[t.t];
    var ids=window.CRM_PES.filter(function(p){ return p.eq===t.eq; }).map(function(p){ return p.id; })
      .filter(function(id){ return s.rem.indexOf(id)<0; }).concat(s.add.filter(function(id){ return s.rem.indexOf(id)<0; }));
    return ids.map(function(id){
      var p=PES[id], a=s.aj[id]||{};
      /* entrada, saída e intervalo vêm do padrão do turno e do cadastro; quem é adicionado à mão tem os seus */
      var r={id:id, nome:p.nome, eqOrig:p.eq, extra:p.eq!==t.eq, areaCad:p.area, area:a.area||p.area, int:a.int!=null?a.int:p.int,
        ent:a.ent||(p.tarde?P.somaH(h[0],2):h[0]), sai:a.sai||h[1], falta:!!a.falta};
      r.min=r.falta?0:P.horasMin(r.ent,r.sai,r.int);
      return r;
    }).sort(function(a,b){ return a.nome.localeCompare(b.nome,'pt-BR'); });
  };

  P.metricas=function(t,s){
    var ps=P.pessoas(t,s), k=P.producao(t), m={pessoas:ps.length, pres:0, faltas:0, minG:0, minS:0, minL:0};
    ps.forEach(function(p){ if(p.falta){ m.faltas++; return; } m.pres++; m.minG+=p.min; if(p.area==='S') m.minS+=p.min; else m.minL+=p.min; });
    var hh=function(kg,mi){ return mi?kg/(mi/60):0; };
    m.hhG=hh(k.exp,m.minG); m.hhL=hh(k.exp,m.minL); m.hhS=hh(k.tri,m.minS);
    return m;
  };

  /* produção do lançamento: tudo que foi pesado entre o início e o término (ou até agora, se o término ainda não chegou).
     Protótipo: os lançamentos de exemplo trazem os kg reais do dia; um período novo ou alterado é estimado pelo ritmo médio por hora. */
  var RIT=(function(){ var c=0,tr=0,e=0,n=0; window.CRM_TURNOS.forEach(function(t){ if(t.conf>0){ c+=t.conf; tr+=t.tri; e+=t.exp; n++; } }); n=n*24||1; return {conf:c/n, tri:tr/n, exp:e/n}; })();
  var AGORA=Date.now();   /* "agora" fixo enquanto a tela está aberta: os kg não andam a cada clique */
  var toD=function(v){ var a=v.split(/[-T:]/); return new Date(+a[0],a[1]-1,+a[2],+a[3],+a[4]); };
  P.producao=function(t){
    if(t.conf!=null&&t.ini===t.ini0&&t.fim===t.fim0) return {conf:t.conf, tri:t.tri, exp:t.exp};
    var fim=Math.min(toD(t.fim).getTime(),AGORA), h=Math.max(0,(fim-toD(t.ini).getTime())/36e5);
    return {conf:RIT.conf*h, tri:RIT.conf*h*0.93, exp:RIT.conf*h*0.93*0.92};
  };
  P.emAndamento=function(t){ return toD(t.fim).getTime()>AGORA; };

  P.ok=function(t,x,p){ window.CRM_OK(t,x,p); };

  /* ordenação pelas colunas: th com data-s (chave) e data-l (rótulo); clicar alterna crescente/decrescente */
  P.sortHeads=function(thead,st,onChange){
    function paint(){ thead.querySelectorAll('th[data-s]').forEach(function(th){ var k=th.getAttribute('data-s'), on=st.k===k;
      th.classList.add('is-sortable'); th.innerHTML='<span class="gk-sort">'+th.getAttribute('data-l')+'<i data-lucide="'+(on?(st.d==='asc'?'arrow-up':'arrow-down'):'arrow-up-down')+'" class="gk-ic"></i></span>'; }); }
    thead.addEventListener('click',function(e){ var th=e.target.closest('th[data-s]'); if(!th) return; var k=th.getAttribute('data-s');
      if(st.k===k) st.d=st.d==='asc'?'desc':'asc'; else { st.k=k; st.d=th.getAttribute('data-d')||'asc'; } paint(); onChange(); });
    paint();
  };
  P.ordena=function(list,st,val){ var m=st.d==='asc'?1:-1;
    return list.slice().sort(function(a,b){ var x=val(a,st.k), y=val(b,st.k);
      var r=(typeof x==='number'&&typeof y==='number')?x-y:String(x).localeCompare(String(y),'pt-BR'); return r*m; }); };
  P.valPessoa=function(p,k){ return k==='nome'?p.nome:k==='area'?(p.area==='S'?'Suja':'Limpa'):k==='ent'?p.ent:k==='sai'?p.sai:k==='int'?p.int:k==='pres'?(p.falta?1:0):p.nome; };
  /* texto do modal de excluir (padrão do sistema: o que acontece e que não volta) */
  P.textoDel=function(){ return 'Este lançamento será excluído e não poderá ser recuperado.'; };

  P.kg=function(v){ return (+v).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2}); };
  P.diaFmt=function(ds){ var a=ds.split('-'); return a[2]+'/'+a[1]+'/'+a[0]; };
  /* "16/12/2026 00:00 – 23:59" no mesmo dia; "16/12/2026 19:00 – 17/12/2026 07:00" quando atravessa o dia */
  P.periodo=function(t){ var i=t.ini.split('T'), f=t.fim.split('T');
    return P.diaFmt(i[0])+' '+i[1]+' – '+(f[0]===i[0]?'':P.diaFmt(f[0])+' ')+f[1]; };
  P.dataHora=function(v){ var a=v.split('T'); return P.diaFmt(a[0])+' '+a[1]; };
  P.fmtInt=function(m){ var h=Math.floor(m/60), r=m%60; return h+'h'+(r?('0'+r).slice(-2):''); };
})();
