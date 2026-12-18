/* GAO CRM — confirmação de ação principal concluída (salvar, excluir, finalizar): modal grande no meio da tela,
   com o check, o título e o que foi feito; OK fecha. Ações pequenas (pesagem, observação, pessoa) seguem com o aviso pequeno.
   CRM_OK(titulo, texto, proxima) — com proxima, abre a página e mostra a confirmação nela */
(function(){
  var KEY='gao_crm_ok';
  function show(tit,txt){
    var ov=document.createElement('div'); ov.className='gk-overlay is-open crm-ok';
    ov.innerHTML='<div class="gk-scrim"></div><div class="gk-modal crm-cm crm-ok-m" role="alertdialog" aria-labelledby="okT"><div class="gk-modal-body"><div class="gk-modal-icon is-ok"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></div>'
      +'<h2 class="gk-h2 crm-ok-t" id="okT"></h2><p class="crm-mp crm-ok-x"></p></div><div class="gk-modal-foot"><button type="button" class="gk-btn gk-btn-primary crm-ok-b">OK</button></div></div>';
    ov.querySelector('.crm-ok-t').textContent=tit; ov.querySelector('.crm-ok-x').textContent=txt||'';
    document.body.appendChild(ov);
    var kd=function(e){ if(e.key==='Escape'||e.key==='Enter'){ e.preventDefault(); fecha(); } };
    var fecha=function(){ ov.remove(); document.removeEventListener('keydown',kd); };
    ov.querySelector('.crm-ok-b').addEventListener('click',fecha); ov.querySelector('.gk-scrim').addEventListener('click',fecha);
    document.addEventListener('keydown',kd); setTimeout(function(){ ov.querySelector('.crm-ok-b').focus(); },0);
    setTimeout(function(){ if(ov.isConnected){ ov.classList.add('is-out'); setTimeout(fecha,200); } },3000);   /* some sozinho depois de 3 s */
  }
  window.CRM_OK=function(tit,txt,prox){
    if(prox){ try{ sessionStorage.setItem(KEY,JSON.stringify({t:tit,x:txt})); }catch(e){} location.href=prox; return; }
    show(tit,txt);
  };
  document.addEventListener('DOMContentLoaded',function(){
    try{ var o=JSON.parse(sessionStorage.getItem(KEY)||'null'); if(o){ sessionStorage.removeItem(KEY); show(o.t,o.x); } }catch(e){} });
})();
