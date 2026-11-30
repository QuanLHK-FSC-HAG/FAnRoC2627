/* FAnRoC 2627 — Không gian quản lý nội bộ BTC (webapp tĩnh, không có bước build).
   Lắp các section từ data/sections/*.js vào <main>, rồi chạy logic tìm kiếm
   + nav của bản export (giữ nguyên). */
(function () {
  'use strict';
  var ORDER = ["tong-quan", "khong-khi", "lap-doi", "robotics", "tai-ve", "drone", "giai-thuong", "cktq", "hoi-dap", "the-le-ho", "moc-chinh"];
  var main = document.querySelector('main.wrap');
  if (main && window.FANROC_SECTIONS) {
    main.innerHTML = ORDER.map(function (id) {
      return window.FANROC_SECTIONS[id] || '';
    }).join('');
  }
})();

(function(){
  var path=document.getElementById('jPath');
  var dot=document.getElementById('jDot');
  var bar=document.getElementById('jBar');
  var cont=document.getElementById('jCont');
  var L=path.getTotalLength();
  path.style.strokeDasharray=L;
  path.style.strokeDashoffset=L;
  var items=[];
  function addPill(m,cls){
    var d=document.createElement('div');
    d.className='pill '+cls;
    var ic=document.createElement('span'); ic.className='ic'; ic.textContent=m.icon;
    var lb=document.createElement('span'); lb.textContent=m.label;
    d.appendChild(ic); d.appendChild(lb);
    document.getElementById('jPills').appendChild(d);
    var pt=path.getPointAtLength(m.p*L);
    d.style.left=(pt.x/1080*100).toFixed(2)+'%';
    d.style.top=(pt.y/1350*100).toFixed(2)+'%';
    items.push({el:d,p:m.p});
  }
  var rise1=[
    {label:'Lập đội',icon:'⚑',p:0.05},
    {label:'Đăng ký',icon:'☑',p:0.11},
    {label:'Đào tạo',icon:'✦',p:0.17},
    {label:'Lắp ráp',icon:'⚙',p:0.22},
    {label:'Luyện tập',icon:'▶',p:0.26}
  ];
  var rise2=[
    {label:'Chiến thuật',icon:'♟',p:0.66},
    {label:'Notebook',icon:'✎',p:0.73},
    {label:'Vibe Coding',icon:'✧',p:0.80},
    {label:'Chung kết',icon:'★',p:0.87},
    {label:'CKTQ',icon:'➤',p:0.93}
  ];
  rise1.forEach(function(m){addPill(m,'r1');});
  rise2.forEach(function(m){addPill(m, m.label==='CKTQ' ? 'r2r' : 'r2');});
  var pk1=document.getElementById('jPk1');
  var pk2=document.getElementById('jPk2');
  pk1.style.left=(400/1080*100).toFixed(2)+'%';
  pk1.style.top=(360/1350*100).toFixed(2)+'%';
  pk2.style.left=(880/1080*100).toFixed(2)+'%';
  pk2.style.top=(270/1350*100).toFixed(2)+'%';
  items.push({el:pk1,p:0.29});
  items.push({el:pk2,p:0.96});
  items.push({el:document.getElementById('jDip'),p:0.58});
  var DUR=11000, CYCLE=13000;
  var start=null;
  var reduced=window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function apply(p){
    path.style.strokeDashoffset=L*(1-p);
    var pt=path.getPointAtLength(p*L);
    dot.setAttribute('cx',pt.x);
    dot.setAttribute('cy',pt.y);
    dot.setAttribute('opacity', p>0 ? '1' : '0');
    bar.style.width=(p*100)+'%';
    for(var i=0;i<items.length;i++){
      if(p>=items[i].p){ items[i].el.classList.add('show'); }
      else { items[i].el.classList.remove('show'); }
    }
    cont.style.opacity = p>=0.99 ? '1' : '0';
  }
  function frame(ts){
    if(start===null){ start=ts; }
    var el=ts-start;
    if(el>=CYCLE){ start=ts; el=0; }
    var p=Math.min(el/DUR,1);
    apply(p);
    requestAnimationFrame(frame);
  }
  if(reduced){
    apply(1);
  } else {
    requestAnimationFrame(frame);
  }
  document.getElementById('jReplay').addEventListener('click',function(){ start=null; });
})();

