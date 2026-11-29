/* FAnRoC 2627 — Không gian quản lý nội bộ BTC (webapp tĩnh, không có bước build).
   Lắp các section từ data/sections/*.js vào <main>, rồi chạy logic tìm kiếm
   + nav của bản export (giữ nguyên). */
(function () {
  'use strict';
  var ORDER = ["tong-quan", "khong-khi", "lap-doi", "robotics", "drone", "giai-thuong", "cktq", "hoi-dap", "the-le-ho", "moc-chinh", "nhan-su", "kinh-phi", "thiet-bi"];
  var main = document.querySelector('main.wrap');
  if (main && window.FANROC_SECTIONS) {
    main.innerHTML = ORDER.map(function (id) {
      return window.FANROC_SECTIONS[id] || '';
    }).join('');
  }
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
  ['giai-thuong','thiet-bi','cktq'].forEach(function(id){var el=document.getElementById(id); if(el) obs.observe(el);});
})();

