// Kalendarz raportów: miesiące sezonu, tydzień z raportem da się kliknąć.
// Nowy raport = nowa linia w RAPORTY (poniedziałek tygodnia, adres strony).
(function(){
  var RAPORTY=[
    {od:'2026-10-05',url:'tydzien-1.html',nr:1,okres:'5–11 października 2026',sprzedaz:'2 491 €',reklama:'477 €',zdanie:'Pierwszy tydzień reklam, najlepsza sprzedaż od półtora miesiąca.'},
    {od:'2026-10-12',url:'tydzien-2.html',nr:2,okres:'12–18 października 2026',sprzedaz:'861 €',reklama:'333 €',zdanie:'Mniejszy budżet, start Caramel −20 %. Koszyki są, zakupów z reklam brak.'},
    {od:'2026-10-19',url:'tydzien-3.html',nr:3,okres:'19–25 października 2026',sprzedaz:'1 151 €',reklama:'92 €',zdanie:'Przygotowania do urodzin. Caramel −20 % nie sprzedał, early access −40 % dał 3 pary w kilka godzin.'},
    {od:'2026-10-26',url:'tydzien-4.html',nr:4,okres:'Raport urodzinowy · 25 października – 1 listopada 2026',sprzedaz:'3 596 €',reklama:'667 €',zdanie:'Cała akcja urodzinowa z wcześniejszym dostępem: 3 596 € i 23 zamówienia, o 26 % więcej niż urodziny 2025 (2 861 €).'},
    {od:'2026-11-02',url:'tydzien-5.html',nr:5,okres:'2–8 listopada 2026',sprzedaz:'221 €',reklama:'123 €',zdanie:'Tydzień po urodzinach: 5 zamówień tylko z marketplace’ów (506 €, po zwrotach 221 €), sklep internetowy 0. Przygotowania do Green Week.'},
    {od:'2026-11-09',url:'tydzien-6.html',nr:6,okres:'9–15 listopada 2026',sprzedaz:'399 €',reklama:'236 €',zdanie:'Same akcesoria: 9 zamówień za 554 € (po zwrotach 399 €, rok temu 400 €), 0 par butów. Reklama bez zakupu wyłączona, start early access i gotowa kampania Green Week.'},
    {od:'2026-11-16',url:'tydzien-7.html',nr:7,okres:'16–22 listopada 2026',sprzedaz:'1 902 €',reklama:'140 €',zdanie:'15 zamówień za 1 902 € + hurt Faire, 7 par butów. Start Green Week 22.11: 824 € w jeden dzień.'},
    {od:'2026-11-23',url:'tydzien-7b.html',nr:'7b',okres:'Green Week · 23–29 listopada 2026',sprzedaz:'9 029 €',reklama:'752 €',zdanie:'Pełny tydzień Green Week −40 %: 80 zamówień za 9 029 € (rok temu 5 560 €), sobota 28.11 22 zamówienia. Meta 738 € za 7 zakupów, wyłączona 29.11.'},
    {od:'2026-11-30',url:'tydzien-8.html',nr:8,okres:'30 listopada – 6 grudnia 2026',sprzedaz:'4 210 €',reklama:'17 €',zdanie:'16 zamówień za 4 210 € (rok temu 2 326 €). Koniec Green Week, potem 3 083 € w pełnych cenach, w tym 7 par w jednym zamówieniu. Meta wyłączona.'},
    {od:'2026-12-07',url:'tydzien-9.html',nr:9,okres:'7–13 grudnia 2026',sprzedaz:'5 310 €',reklama:'280 €',zdanie:'37 zamówień za 5 310 € (rok temu 1 528 €), ze sklepu 2 937 €. Short Caramel 7 par. Beat Santa −25 % na akcesoria i Vegan Gift Guide; reklama Meta bez zakupu.'},
    {od:'2026-12-14',url:'tydzien-10.html',nr:10,okres:'14–20 grudnia 2026',sprzedaz:'2 709 €',reklama:'208 €',zdanie:'Koniec Beat Santa i karta podarunkowa last minute: 21 zamówień za 2 709 € (rok temu 448 €), 7 par butów. Grudzień już +54 % względem całego grudnia 2025.'},
    {od:'2026-12-21',url:'tydzien-11.html',nr:11,okres:'21–27 grudnia 2026',sprzedaz:'1 484 €',reklama:'3 €',zdanie:'Tydzień świąt: 6 zamówień za 1 484 € (po zwrotach 917 €, rok temu 1 142 €), 5 par butów. Reklama prawie wyłączona (3 €). Grudzień już +67 % względem całego grudnia 2025.'},
  ];
  var MIES=['Styczeń','Luty','Marzec','Kwiecień','Maj','Czerwiec','Lipiec','Sierpień','Wrzesień','Październik','Listopad','Grudzień'];
  var el=document.getElementById('kalendarz');if(!el)return;
  var biezacy=el.getAttribute('data-nr');
  function iso(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
  function raport(pon){for(var i=0;i<RAPORTY.length;i++)if(RAPORTY[i].od===iso(pon))return RAPORTY[i];return null}
  var dzis=iso(new Date()),h='';
  for(var m=9;m<=12;m++){ // październik 2026 – styczeń 2027
    var rok=m>11?2027:2026,mi=m%12,pierwszy=new Date(rok,mi,1),ost=new Date(rok,mi+1,0);
    var pon=new Date(pierwszy);pon.setDate(pon.getDate()-((pon.getDay()+6)%7));
    h+='<div class="kMies"><div class="kNaz">'+MIES[mi]+' '+rok+'</div><div class="kSiatka"><span>pn</span><span>wt</span><span>śr</span><span>cz</span><span>pt</span><span>sb</span><span>nd</span>';
    while(pon<=ost){
      var r=raport(pon),kl='kTydz'+(r?' jest':'')+(r&&String(r.nr)===biezacy?' teraz':'');
      h+=r?'<a class="'+kl+'" href="'+r.url+'" title="Raport · tydzień '+r.nr+'">':'<div class="'+kl+'">';
      for(var d=0;d<7;d++){var x=new Date(pon);x.setDate(pon.getDate()+d);
        h+='<span class="'+(x.getMonth()!==mi?'poza':'')+(iso(x)===dzis?' dzis':'')+'">'+x.getDate()+'</span>';}
      h+=r?'</a>':'</div>';
      pon.setDate(pon.getDate()+7);
    }
    h+='</div></div>';
  }
  el.innerHTML='<div class="kNagl">Wybierz tydzień <span>zielone tygodnie mają raport</span></div><div class="kMiesiace">'+h+'</div>';
  var s=document.createElement('style');
  s.textContent='#kalendarz{background:var(--karta);border:1px solid var(--ramka);border-radius:14px;padding:16px 18px;margin:0 0 30px}'+
  '.kNagl{font:500 15px Jost,sans-serif;margin-bottom:12px}.kNagl span{font:400 12.5px Figtree,sans-serif;color:var(--cichy);margin-left:8px}'+
  '.kMiesiace{display:grid;grid-template-columns:repeat(4,1fr);gap:18px}'+
  '.kMies{min-width:0}.kNaz{font-size:13px;font-weight:600;margin-bottom:6px}'+
  '.kSiatka{display:grid;grid-template-columns:1fr;gap:2px;font-size:12px;text-align:center}'+
  '.kSiatka>span{display:inline-block;width:14.28%;color:var(--cichy);font-size:11px}'+
  '.kTydz{display:grid;grid-template-columns:repeat(7,1fr);border-radius:7px;padding:3px 0;color:var(--tekst);text-decoration:none}'+
  '.kTydz .poza{color:#c9c3b6}.kTydz .dzis{font-weight:700;text-decoration:underline}'+
  '.kTydz.jest{background:var(--jasny);color:var(--zielen);font-weight:600}.kTydz.jest:hover{background:#d6e2d1}'+
  '.kTydz.teraz{background:var(--zielen);color:#fff}.kTydz.teraz .poza{color:rgba(255,255,255,.6)}'+
  '.rapK{display:block;background:var(--karta);border:1px solid var(--ramka);border-radius:14px;padding:16px 18px;text-decoration:none;color:inherit}.rapK:hover{border-color:var(--akcent)}.rapK b{display:block;font:400 22px Jost,sans-serif;margin:4px 0}.rapK .zd{display:block;font-size:14.5px;color:#3d3a34}.rapK .lb{display:block;font-size:13px;color:var(--cichy);margin-top:8px}.rapK .lb i{font-style:normal;color:var(--zielen);font-weight:600}.rapK.nowy{border-color:var(--zielen);box-shadow:0 0 0 1px var(--zielen)}#listaRaportow{display:grid;gap:10px}'+
  '@media (max-width:760px){.kMiesiace{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}#kalendarz{padding:14px 10px}.kTydz{font-size:11.5px}}';
  document.head.appendChild(s);
  // lista raportów (strona wyboru), najnowszy na górze
  var li=document.getElementById('listaRaportow');
  if(li){li.innerHTML=RAPORTY.slice().reverse().map(function(r,i){return '<a class="rapK'+(i===0?' nowy':'')+'" href="'+r.url+'"><span class="etyk">Tydzień '+r.nr+(i===0?' · najnowszy':'')+'</span><b>'+r.okres+'</b><span class="zd">'+r.zdanie+'</span><span class="lb">sprzedaż <i>'+r.sprzedaz+'</i> · reklama <i>'+r.reklama+'</i></span></a>'}).join('');}
  // nagłówek dni tygodnia w jednym wierszu
  [].forEach.call(el.querySelectorAll('.kSiatka'),function(g){var sp=[].slice.call(g.children,0,7),w=document.createElement('div');w.className='kTydz';w.style.color='var(--cichy)';w.style.fontSize='11px';sp.forEach(function(x){w.appendChild(x)});g.insertBefore(w,g.firstChild)});
})();
