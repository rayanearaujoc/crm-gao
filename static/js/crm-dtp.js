/* GAO CRM — seletor de data e hora. O campo começa vazio.
   Ao escolher o dia, ele já fica com a hora padrão (Início 00:00, Término 23:59) e o seletor fecha.
   Para mudar a hora, a pessoa abre de novo e usa "Alterar hora" (Hora e Min); escolher o minuto fecha.
   CRM_DTP(root, {value:'AAAA-MM-DDTHH:MM' ou '', horaPadrao:'00:00', onChange:fn}) → {get, set, erro} */
(function(){
  var MES=['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
  var p2=function(n){ return ('0'+n).slice(-2); };
  var isoD=function(d){ return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate()); };
  var br=function(s){ return s.slice(8,10)+'/'+s.slice(5,7)+'/'+s.slice(0,4); };
  var abertos=[];
  document.addEventListener('click',function(e){ abertos.forEach(function(f){ f(e); }); });

  window.CRM_DTP=function(root,o){
    o=o||{};
    var HP=o.horaPadrao||'00:00', val=o.value||'', dia=val.split('T')[0]||'', hora=val.split('T')[1]||HP;
    var ref=new Date(); ref.setDate(1);
    root.classList.add('crm-dtp');
    root.innerHTML='<button type="button" class="gk-input crm-dtp-btn"><span class="crm-dtp-v"></span><i data-lucide="calendar" class="gk-ic"></i></button>'
      +'<div class="crm-dtp-pop" hidden>'
      +'<div class="crm-dtp-cal"><div class="crm-dtp-hd"><button type="button" class="gk-btn gk-btn-ghost gk-btn-icon gk-btn-sm" data-m="-1" aria-label="Mês anterior"><i data-lucide="chevron-left" class="gk-ic"></i></button><b class="crm-dtp-mes"></b><button type="button" class="gk-btn gk-btn-ghost gk-btn-icon gk-btn-sm" data-m="1" aria-label="Próximo mês"><i data-lucide="chevron-right" class="gk-ic"></i></button></div>'
      +'<div class="crm-dtp-sem"><span>D</span><span>S</span><span>T</span><span>Q</span><span>Q</span><span>S</span><span>S</span></div><div class="crm-dtp-dias"></div>'
      +'<div class="crm-dtp-ft" hidden><span>Hora:&nbsp;<b class="crm-dtp-hv"></b></span><button type="button" class="crm-dtp-eh">Alterar hora</button></div></div>'
      +'<div class="crm-dtp-hr" hidden><button type="button" class="crm-dtp-volta" aria-label="Voltar ao calendário"><i data-lucide="chevron-left" class="gk-ic"></i><b class="crm-dtp-dia"></b></button>'
      +'<div class="crm-dtp-cols"><div class="crm-dtp-cl"><span class="crm-dtp-ct">Hora</span><div class="crm-dtp-col" data-c="h"></div></div><div class="crm-dtp-cl"><span class="crm-dtp-ct">Min</span><div class="crm-dtp-col" data-c="m"></div></div></div></div>'
      +'</div>';
    var btn=root.querySelector('.crm-dtp-btn'), pop=root.querySelector('.crm-dtp-pop'), vEl=root.querySelector('.crm-dtp-v');
    var vCal=root.querySelector('.crm-dtp-cal'), vHr=root.querySelector('.crm-dtp-hr');
    var colH=root.querySelector('[data-c="h"]'), colM=root.querySelector('[data-c="m"]');
    var h='', m=''; for(var i=0;i<24;i++) h+='<button type="button" data-h="'+p2(i)+'">'+p2(i)+'</button>';
    for(var j=0;j<60;j++) m+='<button type="button" data-mi="'+p2(j)+'">'+p2(j)+'</button>';
    colH.innerHTML=h; colM.innerHTML=m;

    function txt(){ if(!dia){ vEl.textContent='Selecione'; vEl.classList.add('is-ph'); return; }
      vEl.classList.remove('is-ph'); vEl.textContent=br(dia)+' '+hora; }
    function cal(){
      root.querySelector('.crm-dtp-mes').textContent=MES[ref.getMonth()]+' '+ref.getFullYear();
      var ini=new Date(ref), hoje=isoD(new Date()), out=''; ini.setDate(1-ini.getDay());
      for(var k=0;k<42;k++){ var d=new Date(ini); d.setDate(ini.getDate()+k); var s=isoD(d);
        out+='<button type="button" data-d="'+s+'" class="'+(d.getMonth()!==ref.getMonth()?'is-out ':'')+(s===hoje?'is-hoje ':'')+(s===dia?'is-sel':'')+'">'+d.getDate()+'</button>'; }
      root.querySelector('.crm-dtp-dias').innerHTML=out;
    }
    function marcaHora(rolar){
      var hh=hora.slice(0,2), mm=hora.slice(3,5);
      colH.querySelectorAll('button').forEach(function(b){ b.classList.toggle('is-sel',b.getAttribute('data-h')===hh); });
      colM.querySelectorAll('button').forEach(function(b){ b.classList.toggle('is-sel',b.getAttribute('data-mi')===mm); });
      if(rolar){ var a=colH.querySelector('.is-sel'), b=colM.querySelector('.is-sel');
        colH.scrollTop=a?Math.max(0,a.offsetTop-colH.offsetTop-8):0; colM.scrollTop=b?Math.max(0,b.offsetTop-colM.offsetTop-8):0; }
    }
    function passo(qual){ vCal.hidden=qual!=='cal'; vHr.hidden=qual!=='hora';
      if(qual==='cal'){ cal(); var ft=root.querySelector('.crm-dtp-ft'); ft.hidden=!dia; root.querySelector('.crm-dtp-hv').textContent=hora; } else { root.querySelector('.crm-dtp-dia').textContent=br(dia); marcaHora(true); } }
    function muda(){ txt(); btn.classList.remove('is-error'); if(o.onChange) o.onChange(api.get()); }
    function abre(){ ref=dia?new Date(+dia.slice(0,4),+dia.slice(5,7)-1,1):new Date(); ref.setDate(1);
      pop.hidden=false; root.classList.add('is-open'); passo('cal'); if(window.lucide) lucide.createIcons(); }
    function fecha(){ pop.hidden=true; root.classList.remove('is-open'); }

    btn.addEventListener('click',function(){ pop.hidden?abre():fecha(); });
    pop.addEventListener('click',function(e){ e.stopPropagation(); });
    abertos.push(function(e){ if(!pop.hidden&&!root.contains(e.target)) fecha(); });
    root.querySelector('.crm-dtp-hd').addEventListener('click',function(e){ var b=e.target.closest('[data-m]'); if(!b) return; ref.setMonth(ref.getMonth()+(+b.getAttribute('data-m'))); cal(); });
    /* 1. o dia: já vale com a hora padrão e fecha */
    root.querySelector('.crm-dtp-dias').addEventListener('click',function(e){ var b=e.target.closest('[data-d]'); if(!b) return;
      var novo=!dia; dia=b.getAttribute('data-d'); if(novo) hora=HP; muda(); fecha(); });
    root.querySelector('.crm-dtp-eh').addEventListener('click',function(){ passo('hora'); });
    root.querySelector('.crm-dtp-volta').addEventListener('click',function(){ passo('cal'); });
    /* 2. a hora e o minuto */
    colH.addEventListener('click',function(e){ var b=e.target.closest('[data-h]'); if(!b) return; hora=b.getAttribute('data-h')+hora.slice(2); marcaHora(false); muda(); });
    colM.addEventListener('click',function(e){ var b=e.target.closest('[data-mi]'); if(!b) return; hora=hora.slice(0,3)+b.getAttribute('data-mi'); marcaHora(false); muda(); fecha(); });

    var api={ get:function(){ return dia?dia+'T'+hora:''; },
      set:function(v){ dia=v?v.split('T')[0]:''; hora=v?v.split('T')[1]:HP; txt(); },
      erro:function(on){ btn.classList.toggle('is-error',!!on); } };
    txt();
    return api;
  };
})();
