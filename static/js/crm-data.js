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
