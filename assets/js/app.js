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
  var isMobile = window.matchMedia && window.matchMedia('(max-width: 620px)').matches;
  if(isMobile){
    document.getElementById('jReplay').addEventListener('click', function(){
      var m = document.getElementById('jMobile');
      var kids = m.querySelectorAll('.jm-step,.jm-peak,.jm-dip,.jm-end');
      for(var i=0;i<kids.length;i++){ kids[i].style.animation='none'; void kids[i].offsetWidth; kids[i].style.animation=''; }
    });
    return;
  }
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
    {label:'Đăng ký',icon:'☑',p:0.10},
    {label:'Đào tạo',icon:'✦',p:0.15},
    {label:'Lắp ráp',icon:'⚙',p:0.20},
    {label:'Luyện tập',icon:'▶',p:0.24}
  ];
  var rise2=[
    {label:'Chiến thuật',icon:'♟',p:0.66},
    {label:'Notebook',icon:'✎',p:0.73},
    {label:'Vibe Coding',icon:'✧',p:0.80},
    {label:'Chung kết',icon:'★',p:0.89},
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


(function(){
  var isMobile = window.matchMedia && window.matchMedia('(max-width: 620px)').matches;
  if(isMobile){
    document.getElementById('dReplay').addEventListener('click', function(){
      var m = document.getElementById('dMobile');
      var kids = m.querySelectorAll('.jm-step,.jm-peak,.jm-dip,.jm-end');
      for(var i=0;i<kids.length;i++){ kids[i].style.animation='none'; void kids[i].offsetWidth; kids[i].style.animation=''; }
    });
    return;
  }
  var path=document.getElementById('dPath');
  var dot=document.getElementById('dDot');
  var bar=document.getElementById('dBar');
  var cont=document.getElementById('dCont');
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
    document.getElementById('dPills').appendChild(d);
    var pt=path.getPointAtLength(m.p*L);
    d.style.left=(pt.x/1080*100).toFixed(2)+'%';
    d.style.top=(pt.y/1350*100).toFixed(2)+'%';
    items.push({el:d,p:m.p});
  }
  var rise1=[
    {label:'Lập đội',icon:'⚑',p:0.05},
    {label:'Đăng ký',icon:'☑',p:0.10},
    {label:'Đào tạo',icon:'✦',p:0.15},
    {label:'Luyện tập mô phỏng',icon:'▶',p:0.20},
    {label:'Vòng loại mô phỏng',icon:'♟',p:0.24}
  ];
  var rise2=[
    {label:'Tập huấn thiết bị thật',icon:'✈',p:0.68},
    {label:'Chung kết cơ sở',icon:'★',p:0.82},
    {label:'CKTQ',icon:'➤',p:0.93}
  ];
  rise1.forEach(function(m){addPill(m,'r1');});
  rise2.forEach(function(m){addPill(m, m.label==='CKTQ' ? 'r2r' : 'r2');});
  var pk1=document.getElementById('dPk1');
  var pk2=document.getElementById('dPk2');
  pk1.style.left=(400/1080*100).toFixed(2)+'%';
  pk1.style.top=(360/1350*100).toFixed(2)+'%';
  pk2.style.left=(880/1080*100).toFixed(2)+'%';
  pk2.style.top=(270/1350*100).toFixed(2)+'%';
  items.push({el:pk1,p:0.29});
  items.push({el:pk2,p:0.96});
  items.push({el:document.getElementById('dDip'),p:0.58});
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
  document.getElementById('dReplay').addEventListener('click',function(){ start=null; });
})();


(function(){
  var q=document.getElementById('q');
  var secs=document.querySelectorAll('[data-search]');
  function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');}
  q.addEventListener('input',function(){
    var v=norm(q.value.trim());
    secs.forEach(function(s){
      if(!v){s.classList.remove('hidden-by-search');return;}
      s.classList.toggle('hidden-by-search', norm(s.textContent).indexOf(v)===-1);
    });
  });
  // active nav
  var links=document.querySelectorAll('.nav a');
  var obs=new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(e.isIntersecting){
        links.forEach(function(a){a.classList.toggle('active', a.getAttribute('href')==='#'+e.target.id);});
      }
    });
  },{rootMargin:'-30% 0px -60% 0px'});
  secs.forEach(function(s){obs.observe(s);});
  ['giai-thuong','cktq'].forEach(function(id){var el=document.getElementById(id); if(el) obs.observe(el);});
  // Trình xem slide trực tiếp — Bộ thiết bị kỹ thuật bắt buộc Robotics
  (function(){
    var stage=document.getElementById('svStage');
    if(!stage) return;
    var imgs=stage.querySelectorAll('img');
    var titles=[
      'Bộ thiết bị kỹ thuật bắt buộc Robotics FAnRoC',
      'Sai một món là không được thi đấu',
      'Trong robot chỉ được có những món này',
      'Cắm thẳng vào mạch, lái bằng tay cầm PS2',
      'Robot phải vừa trong khung đo',
      'Có món được dùng, có món cấm hẳn',
      'Lá cờ đúng chuẩn và 24 mục kiểm tra',
      'Mỗi đội tự mua, tự chuẩn bị thiết bị',
      'Đạt đủ 24 mục, robot mới được vào sân'
    ];
    var count=document.getElementById('svCount');
    var title=document.getElementById('svTitle');
    var prev=document.getElementById('svPrev');
    var next=document.getElementById('svNext');
    var dotsBox=document.getElementById('svDots');
    var cur=0, dots=[];
    for(var i=0;i<imgs.length;i++){
      (function(idx){
        var d=document.createElement('button');
        d.type='button'; d.className='sv-dot';
        d.setAttribute('aria-label','Xem slide '+(idx+1)+': '+titles[idx]);
        d.addEventListener('click',function(){show(idx);});
        dotsBox.appendChild(d); dots.push(d);
      })(i);
    }
    function show(n){
      cur=Math.max(0,Math.min(imgs.length-1,n));
      for(var j=0;j<imgs.length;j++){
        imgs[j].classList.toggle('active', j===cur);
        dots[j].classList.toggle('active', j===cur);
        dots[j].setAttribute('aria-current', j===cur ? 'true' : 'false');
      }
      count.textContent='Slide '+(cur+1)+' / '+imgs.length;
      title.textContent='Slide '+(cur+1)+' — '+titles[cur];
      prev.disabled = cur===0;
      next.disabled = cur===imgs.length-1;
    }
    prev.addEventListener('click',function(){show(cur-1);});
    next.addEventListener('click',function(){show(cur+1);});
    var tx=null;
    stage.addEventListener('touchstart',function(e){tx=e.changedTouches[0].clientX;},{passive:true});
    stage.addEventListener('touchend',function(e){
      if(tx===null) return;
      var dx=e.changedTouches[0].clientX-tx; tx=null;
      if(Math.abs(dx)<40) return;
      show(dx<0 ? cur+1 : cur-1);
    },{passive:true});
    show(0);
  })();
})();

