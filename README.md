# FAnRoC 2627 — Không gian quản lý nội bộ BTC

Webapp tĩnh (HTML + CSS + JS, không có bước build) của Không gian quản lý
nội bộ FAnRoC 2026–2027 — FSC Hậu Giang: thể lệ, lịch trình, số đội, giải
vòng cơ sở và suất dự CKTQ (chủ đề CYAN FLAMES — Thanh Hỏa).

> **Lưu hành nội bộ.** Tài liệu này chỉ dùng trong BTC cơ sở FSC Hậu Giang,
> không dùng truyền thông.

## Cấu trúc

```
├── index.html            # Shell: hero, nav, <main> (section lắp bằng JS), footer
├── assets/
│   ├── css/style.css     # Toàn bộ CSS từ bản export
│   └── js/app.js         # Lắp section, tìm kiếm + nav
├── data/
│   └── sections/*.js     # Mỗi section một file (HTML dưới dạng chuỗi JS)
├── tools/
│   ├── split.py          # Tách bản export mới thành cấu trúc này
│   └── verify.py         # Kiểm chứng sau khi tách
├── vercel.json           # Site tĩnh, không có bước build
└── README.md
```

Nội dung 11 section (đúng thứ tự bản export): Tổng quan, Không khí sự kiện
mùa 1, Nguyên tắc lập đội, Robotics, Tải về — ThingBot FanRoc Game, Drone
Soccer, Giải thưởng vòng cơ sở, Suất dự CKTQ, Hỏi – đáp nhanh, Thể lệ & tài
liệu tham khảo của HO, Mốc chính — 8 bảng. Ảnh được nhúng base64 trực tiếp
trong từng section; nếu một section quá lớn (chuỗi JSON >= 3,5 MiB, ví dụ
mục Robotics có 9 slide tóm tắt yêu cầu) thì chuỗi được tách thành nhiều
file phần `data/sections/<id>.js`, `<id>-2.js`, ... (nối lại đúng chuỗi
gốc khi nạp) vì file nhị phân không đẩy được qua connector GitHub. Link
đăng ký đội là Google Form (nút "Đăng ký đội ngay" ở hero). File Word kế
hoạch gốc KHÔNG còn nhúng trong webapp (mục Thuật ngữ đã gỡ khỏi không
gian ngày 26/11/2026); BTC đối chiếu bằng file .docx lưu trên Drive.

## Deploy lên Vercel

1. Import repo này trên Vercel (Add New → Project → chọn repo `FAnRoC2627`).
2. Framework Preset: **Other** (không chọn framework nào).
3. Build Command: để trống; Output Directory: để trống (thư mục gốc).
4. Deploy. Vercel cấp link `*.vercel.app`; có thể gắn tên miền riêng sau.
   Vercel tự deploy lại mỗi khi có commit mới lên repo.

## Chạy local

Mở trực tiếp `index.html` bằng trình duyệt (webapp không dùng `fetch()`
nên chạy được cả với `file://`), hoặc chạy server tĩnh:

```bash
python3 -m http.server 8000
# mở http://localhost:8000
```

## Cập nhật nội dung

Một nguồn sự thật là không gian trên Muse (artifact
`fanroc-2627-khong-gian-quan-ly-noi-bo-btc`): sửa nội dung trên không gian
trước, rồi export bản mới và chạy lại:

```bash
python3 tools/split.py <file-export.html> .
python3 tools/verify.py <file-export.html> .
```

Kiểm chứng: `node --check` mọi file JS; đủ 11 section đúng thứ tự, đủ
8 bảng, số dòng mỗi bảng khớp bản export; mọi file < 3,5 MiB.
