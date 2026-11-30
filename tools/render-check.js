#!/usr/bin/env node
/* Kiểm chứng render thật của webapp FAnRoC2627 bằng jsdom:
   nạp index.html + toàn bộ script, rồi kiểm tra DOM render ra.
   Dùng: node tools/render-check.js [thu-muc-repo]
   Cập nhật 30/11/2026 theo cấu trúc hiện tại: 11 section, 8 bảng, không
   còn file .docx nhúng (mục Thuật ngữ đã gỡ 26/11/2026). */
const fs = require('fs');
const path = require('path');
const { JSDOM, VirtualConsole } = require('/tmp/jsdom-test/node_modules/jsdom');

const repo = process.argv[2] || path.join(__dirname, '..');
const indexPath = path.resolve(path.join(repo, 'index.html'));
let html = fs.readFileSync(indexPath, 'utf8');
// Bỏ link Google Fonts để test không cần mạng (không ảnh hưởng cấu trúc).
html = html.replace(/<link[^>]*fonts\.googleapis\.com[^>]*>/g, '');

const errors = [];
const vc = new VirtualConsole();
// Lọc nhiễu riêng của jsdom (không phải lỗi của trang): API chưa implement
// (canvas/media), lỗi nạp tài nguyên iframe (responseStart) và matchMedia
// trong iframe nhúng (trang chính luôn gọi matchMedia có guard).
const JSDOM_NOISE = ['Not implemented', 'responseStart', 'matchMedia'];
vc.on('jsdomError', (e) => {
  const msg = e.detail && e.detail.stack || e.message || '';
  if (JSDOM_NOISE.some((n) => msg.includes(n))) return;
  errors.push('jsdomError: ' + msg);
});
vc.on('error', (...a) => errors.push('console.error: ' + a.join(' ')));

const dom = new JSDOM(html, {
  url: 'file://' + indexPath,
  runScripts: 'dangerously',
  resources: 'usable',
  virtualConsole: vc,
  beforeParse(window) {
    window.IntersectionObserver = class {
      constructor() {}
      observe() {}
      unobserve() {}
      disconnect() {}
    };
    // jsdom không có matchMedia / requestAnimationFrame / SVG geometry:
    // stub đủ để script infographic chạy không lỗi (không assert vị trí).
    // Trong jsdom, <path> chỉ là SVGElement thuần (không có SVGPathElement).
    window.matchMedia = () => ({ matches: false, addListener() {}, removeListener() {} });
    window.requestAnimationFrame = (cb) => setTimeout(() => cb(Date.now()), 16);
    const svgProto = (window.SVGPathElement && window.SVGPathElement.prototype)
      || (window.SVGGeometryElement && window.SVGGeometryElement.prototype)
      || (window.SVGElement && window.SVGElement.prototype)
      || window.Element.prototype;
    svgProto.getTotalLength = function () { return 1000; };
    svgProto.getPointAtLength = function () { return { x: 0, y: 0 }; };
  },
});

function fail(msg) { console.error('RENDER FAIL:', msg); process.exit(1); }

dom.window.addEventListener('load', () => {
  setTimeout(() => {
    const d = dom.window.document;
    const ok = [];
    try {
      const EXPECTED = ['tong-quan', 'khong-khi', 'lap-doi', 'robotics', 'tai-ve', 'drone', 'giai-thuong', 'cktq', 'hoi-dap', 'the-le-ho', 'moc-chinh'];
      // 1. Sections trong <main>
      const secs = [...d.querySelectorAll('main.wrap > section')].map((s) => s.id);
      if (JSON.stringify(secs) !== JSON.stringify(EXPECTED)) fail('section trong main sai: ' + JSON.stringify(secs));
      ok.push('11 section trong <main>, đúng thứ tự: ' + secs.join(', '));

      // 2. Bảng + số dòng
      const tables = [...d.querySelectorAll('table')];
      if (tables.length !== 8) fail('số bảng: ' + tables.length);
      const rows = tables.map((t) => t.querySelectorAll('tr').length);
      const wantRows = [3, 6, 4, 4, 7, 7, 8, 7];
      if (JSON.stringify(rows) !== JSON.stringify(wantRows)) fail('số dòng/bảng sai: ' + JSON.stringify(rows));
      ok.push('8 bảng, số dòng mỗi bảng khớp export: [' + rows.join(', ') + ']');

      // 3. Nav: 11 link anchor đúng section, đúng thứ tự
      const navHrefs = [...d.querySelectorAll('.nav a')].map((a) => a.getAttribute('href'));
      const wantNav = EXPECTED.map((id) => '#' + id);
      if (JSON.stringify(navHrefs) !== JSON.stringify(wantNav)) fail('nav sai: ' + JSON.stringify(navHrefs));
      ok.push('nav đủ 11 link anchor đúng section (đúng thứ tự)');

      // 4. Tìm kiếm: gõ "robotics" chỉ còn section chứa từ đó; xoá thì hiện lại hết
      const q = d.getElementById('q');
      q.value = 'robotics';
      q.dispatchEvent(new dom.window.Event('input', { bubbles: true }));
      const hidden = [...d.querySelectorAll('section.hidden-by-search')].map((s) => s.id);
      const visible = secs.filter((id) => !hidden.includes(id));
      if (!visible.includes('robotics') || visible.length >= secs.length) fail('tìm kiếm sai: visible=' + JSON.stringify(visible));
      q.value = '';
      q.dispatchEvent(new dom.window.Event('input', { bubbles: true }));
      if (d.querySelectorAll('section.hidden-by-search').length !== 0) fail('xoá tìm kiếm không hiện lại hết');
      ok.push('tìm kiếm hoạt động: gõ "robotics" còn ' + visible.length + ' section hiện (' + visible.join(', ') + '), xoá thì hiện lại đủ 11');

      // 5. Hero + footer
      const h1 = d.querySelector('.hero h1');
      if (!h1 || !h1.textContent.includes('FAnRoC')) fail('thiếu tiêu đề hero');
      const footer = d.querySelector('footer');
      if (!footer || !footer.textContent.includes('CYAN FLAMES')) fail('thiếu footer');
      ok.push('hero + footer đầy đủ');

      // 6. Trình xem slide trực tiếp trong mục Robotics: 9 ảnh, chuyển slide được
      const stage = d.getElementById('svStage');
      if (!stage) fail('thiếu trình xem slide #svStage');
      const imgs = stage.querySelectorAll('img');
      if (imgs.length !== 9) fail('số ảnh slide: ' + imgs.length);
      const count = d.getElementById('svCount');
      if (!count || count.textContent.trim() !== 'Slide 1 / 9') fail('svCount ban đầu sai: ' + (count && count.textContent));
      d.getElementById('svNext').dispatchEvent(new dom.window.Event('click', { bubbles: true }));
      if (d.getElementById('svCount').textContent.trim() !== 'Slide 2 / 9') fail('bấm Tiếp không sang slide 2');
      ok.push('trình xem slide: 9 ảnh, bấm Tiếp sang Slide 2 / 9');

      // 7. Băng cảnh báo bắt buộc đọc luật + link giả lập Drone
      if (!d.querySelector('.law-warn')) fail('thiếu băng cảnh báo .law-warn');
      const stem = [...d.querySelectorAll('a')].find((a) => (a.getAttribute('href') || '').includes('stemdrone.vn/dashboard'));
      if (!stem) fail('thiếu link giả lập Drone stemdrone.vn/dashboard');
      ok.push('băng cảnh báo đọc luật + link giả lập Drone có mặt');

      if (errors.length) fail('lỗi JS/console khi render: ' + errors.slice(0, 3).join(' | '));
      ok.push('không có lỗi JS/console khi render');
    } catch (e) {
      fail(e.message);
    }
    console.log('RENDER OK:');
    ok.forEach((l) => console.log('  -', l));
    process.exit(0);
  }, 800);
});
