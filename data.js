// TOÀN BỘ NỘI DUNG CỦA TRANG NẰM Ở ĐÂY. Sửa file này, không cần đụng index.html.
// nghe: dj | vj | visual | design
// anh: tên file ảnh đặt cạnh index.html (vd "anh/gala.jpg"). Để trống thì trang tự vẽ hình LED thay ảnh.
// Dòng nào để trống "" thì trang tự ẩn, riêng liên hệ sẽ hiện "Chưa có".
window.PROFILE = {
  duLieuMau: false, // đổi thành false khi đã thay hết nội dung thật
  ten: "Thành Middle",
  tieuDe: "All for your event",
  ket: "Thanks for watching", // lời kết cuối trang
  goiYKet: ["Thanks for watching", "See you at the next show", "Until the next show", "Your event is next", "Hẹn gặp ở sự kiện tới"],
  gioiThieu: "Music Controller, DJ Event, VJ Hội Nghị, Visual Artist, Designer",

  nghe: [
    {
      id: "dj", ten: "DJ sự kiện", led: "DJ",
      ngan: "Nhạc theo đúng kịch bản và không khí khách mời, từ đón khách đến cao trào."
    },
    {
      id: "vj", ten: "VJ LED hội nghị", led: "VJ",
      ngan: "Kỹ thuật chỉnh LED và chạy nội dung tại hội nghị, trên hệ thống màn của đơn vị tổ chức."
    },
    {
      id: "visual", ten: "Visual artist", led: "VISUAL",
      ngan: "Hình ảnh chuyển động làm riêng cho từng sân khấu, từng bài nhạc."
    },
    {
      id: "design", ten: "Designer", led: "DESIGN",
      ngan: "Bộ nhận diện sự kiện thống nhất, từ key visual đến ấn phẩm in."
    }
  ],

  duAn: [
    {"ten": "Samtec: Under the Sea", "nghe": "dj", "nam": "2026", "diaDiem": "", "vaiTro": "", "moTa": "", "video": "", "media": [{"url": "anh/2026-samtec-1.webp", "type": "image", "w": 1200, "h": 800}, {"url": "anh/2026-samtec-4.webp", "type": "image", "w": 1800, "h": 1200}, {"url": "anh/2026-samtec-2.webp", "type": "image", "w": 1800, "h": 1200}, {"url": "anh/2026-samtec-5.webp", "type": "image", "w": 1800, "h": 1200}, {"url": "anh/2026-samtec-3.webp", "type": "image", "w": 1374, "h": 1145}], "lon": true, "led": false, "fx": false, "ord": 2026099},
    {"ten": "UOB", "nghe": "dj", "nam": "2026", "diaDiem": "", "vaiTro": "", "moTa": "", "video": "", "media": [{"url": "anh/2026-uob-1.webp", "type": "image", "w": 1800, "h": 1201}, {"url": "anh/2026-uob-2.webp", "type": "image", "w": 1800, "h": 1201}, {"url": "anh/2026-uob-3.webp", "type": "image", "w": 1142, "h": 1707}, {"url": "anh/2026-uob-4.webp", "type": "image", "w": 1800, "h": 1201}, {"url": "anh/2026-uob-5.webp", "type": "image", "w": 1800, "h": 1201}, {"url": "anh/2026-uob-6.webp", "type": "image", "w": 1800, "h": 1201}], "lon": false, "led": false, "fx": false, "ord": 2026098},
    {"ten": "Lễ hội Bia Hà Nội", "nghe": "dj", "nam": "2026", "diaDiem": "", "vaiTro": "", "moTa": "", "video": "", "media": [{"url": "anh/2026-bia-ha-noi-1.webp", "type": "image", "w": 1448, "h": 1086}, {"url": "anh/2026-bia-ha-noi-2.webp", "type": "image", "w": 1350, "h": 1800}], "lon": false, "led": false, "fx": false, "ord": 2026097},
    {"ten": "Marsh", "nghe": "dj", "nam": "2026", "diaDiem": "", "vaiTro": "", "moTa": "", "video": "", "media": [{"url": "anh/2026-marsh-1.webp", "type": "image", "w": 1350, "h": 1800}, {"url": "anh/2026-marsh-2.webp", "type": "image", "w": 1350, "h": 1800}, {"url": "anh/2026-marsh-3.webp", "type": "image", "w": 1350, "h": 1800}, {"url": "anh/2026-marsh-4.webp", "type": "image", "w": 1350, "h": 1800}, {"url": "anh/2026-marsh-5.webp", "type": "image", "w": 1350, "h": 1800}], "lon": false, "led": false, "fx": false, "ord": 2026096},
    {"ten": "Richy", "nghe": "dj", "nam": "2026", "diaDiem": "", "vaiTro": "", "moTa": "", "video": "", "media": [{"url": "anh/2026-richy-1.webp", "type": "image", "w": 1800, "h": 1350}, {"url": "anh/2026-richy-2.webp", "type": "image", "w": 1800, "h": 1350}, {"url": "anh/2026-richy-3.webp", "type": "image", "w": 1800, "h": 1350}, {"url": "anh/2026-richy-4.webp", "type": "image", "w": 1012, "h": 1800}, {"url": "anh/2026-richy-5.webp", "type": "image", "w": 1350, "h": 1800}, {"url": "anh/2026-richy-6.webp", "type": "image", "w": 1800, "h": 1350}, {"url": "anh/2026-richy-7.webp", "type": "image", "w": 1350, "h": 1800}, {"url": "anh/2026-richy-8.webp", "type": "image", "w": 1350, "h": 1800}], "lon": false, "led": false, "fx": false, "ord": 2026095},
    {"ten": "FPTS", "nghe": "dj", "nam": "2026", "diaDiem": "", "vaiTro": "", "moTa": "", "video": "", "media": [{"url": "anh/2026-fpts-1.webp", "type": "image", "w": 1350, "h": 1800}, {"url": "anh/2026-fpts-2.webp", "type": "image", "w": 1350, "h": 1800}], "lon": false, "led": false, "fx": false, "ord": 2026094},
    {"ten": "Herbalife Year End Party", "nghe": "dj", "nam": "2025", "diaDiem": "", "vaiTro": "", "moTa": "", "video": "", "media": [{"url": "anh/2025-herbalife-yep-1.webp", "type": "image", "w": 1800, "h": 1200}, {"url": "anh/2025-herbalife-yep-5.webp", "type": "image", "w": 1800, "h": 1200}, {"url": "anh/2025-herbalife-yep-2.webp", "type": "image", "w": 1800, "h": 1200}, {"url": "anh/2025-herbalife-yep-3.webp", "type": "image", "w": 1800, "h": 1200}, {"url": "anh/2025-herbalife-yep-4.webp", "type": "image", "w": 1800, "h": 1200}], "lon": false, "led": false, "fx": false, "ord": 2025099},
    {"ten": "Trạm Yêu", "nghe": "dj", "nam": "2025", "diaDiem": "", "vaiTro": "", "moTa": "", "video": "", "media": [{"url": "anh/2025-tram-yeu-1.webp", "type": "image", "w": 1800, "h": 1200}, {"url": "anh/2025-tram-yeu-2.webp", "type": "image", "w": 1800, "h": 1350}, {"url": "anh/2025-tram-yeu-3.webp", "type": "image", "w": 1350, "h": 1800}, {"url": "anh/2025-tram-yeu-4.webp", "type": "image", "w": 1800, "h": 1350}, {"url": "anh/2025-tram-yeu-5.webp", "type": "image", "w": 1800, "h": 1350}], "lon": false, "led": false, "fx": false, "ord": 2025098},
    {"ten": "Tiger Lumifest", "nghe": "dj", "nam": "2025", "diaDiem": "", "vaiTro": "", "moTa": "", "video": "", "media": [{"url": "anh/2025-tiger-lumifest-1.webp", "type": "image", "w": 1800, "h": 1200}, {"url": "anh/2025-tiger-lumifest-2.webp", "type": "image", "w": 1800, "h": 1200}, {"url": "anh/2025-tiger-lumifest-3.webp", "type": "image", "w": 1800, "h": 1350}, {"url": "anh/2025-tiger-lumifest-4.webp", "type": "image", "w": 1350, "h": 1800}], "lon": false, "led": false, "fx": false, "ord": 2025097},
    {"ten": "Húc Fest", "nghe": "dj", "nam": "2025", "diaDiem": "", "vaiTro": "", "moTa": "", "video": "", "media": [{"url": "anh/2025-huc-fest-1.webp", "type": "image", "w": 1800, "h": 1201}, {"url": "anh/2025-huc-fest-2.webp", "type": "image", "w": 1350, "h": 1800}, {"url": "anh/2025-huc-fest-3.webp", "type": "image", "w": 1350, "h": 1800}, {"url": "anh/2025-huc-fest-4.webp", "type": "image", "w": 1350, "h": 1800}], "lon": false, "led": false, "fx": false, "ord": 2025096},
    {"ten": "Techcombank Outing", "nghe": "dj", "nam": "2025", "diaDiem": "", "vaiTro": "", "moTa": "", "video": "", "media": [{"url": "anh/2025-techcombank-1.webp", "type": "image", "w": 1800, "h": 1200}, {"url": "anh/2025-techcombank-2.webp", "type": "image", "w": 1800, "h": 1200}, {"url": "anh/2025-techcombank-3.webp", "type": "image", "w": 1350, "h": 1800}], "lon": false, "led": false, "fx": false, "ord": 2025095},
    {"ten": "Herbalife Outing", "nghe": "dj", "nam": "2025", "diaDiem": "", "vaiTro": "", "moTa": "", "video": "", "media": [{"url": "anh/2025-herbalife-outing-1.webp", "type": "image", "w": 1800, "h": 1201}, {"url": "anh/2025-herbalife-outing-2.webp", "type": "image", "w": 1800, "h": 1201}], "lon": false, "led": false, "fx": false, "ord": 2025094},
    {"ten": "OMO Fest", "nghe": "dj", "nam": "2025", "diaDiem": "", "vaiTro": "", "moTa": "", "video": "", "media": [{"url": "anh/2025-omo-fest-1.webp", "type": "image", "w": 1200, "h": 1800}, {"url": "anh/2025-omo-fest-2.webp", "type": "image", "w": 1800, "h": 1182}, {"url": "anh/2025-omo-fest-3.webp", "type": "image", "w": 960, "h": 1144}], "lon": false, "led": false, "fx": false, "ord": 2025093},
    {"ten": "Vòng Tay Nắng", "nghe": "dj", "nam": "2025", "diaDiem": "", "vaiTro": "", "moTa": "", "video": "", "media": [{"url": "anh/2025-vong-tay-nang-1.webp", "type": "image", "w": 1800, "h": 1200}, {"url": "anh/2025-vong-tay-nang-2.webp", "type": "image", "w": 1800, "h": 1013}, {"url": "anh/2025-vong-tay-nang-3.webp", "type": "image", "w": 1800, "h": 1200}, {"url": "anh/2025-vong-tay-nang-4.webp", "type": "image", "w": 1350, "h": 1800}], "lon": false, "led": false, "fx": false, "ord": 2025092},
    {"ten": "Winter Joy", "nghe": "dj", "nam": "2025", "diaDiem": "", "vaiTro": "", "moTa": "", "video": "", "media": [{"url": "anh/2025-winter-joy-1.webp", "type": "image", "w": 1350, "h": 1800}, {"url": "anh/2025-winter-joy-2.webp", "type": "image", "w": 1800, "h": 1200}, {"url": "anh/2025-winter-joy-3.webp", "type": "image", "w": 1800, "h": 1350}, {"url": "anh/2025-winter-joy-4.webp", "type": "image", "w": 1350, "h": 1800}], "lon": false, "led": false, "fx": false, "ord": 2025091},
    {"ten": "FPT City", "nghe": "dj", "nam": "2025", "diaDiem": "", "vaiTro": "", "moTa": "", "video": "", "media": [{"url": "anh/2025-fpt-city-1.webp", "type": "image", "w": 1350, "h": 1800}, {"url": "anh/2025-fpt-city-2.webp", "type": "image", "w": 1800, "h": 1350}], "lon": false, "led": false, "fx": false, "ord": 2025090},
    {"ten": "Amway", "nghe": "dj", "nam": "2025", "diaDiem": "", "vaiTro": "", "moTa": "", "video": "", "media": [{"url": "anh/2025-amway-1.webp", "type": "image", "w": 1800, "h": 1350}, {"url": "anh/2025-amway-2.webp", "type": "image", "w": 1800, "h": 1201}, {"url": "anh/2025-amway-3.webp", "type": "image", "w": 1800, "h": 1200}, {"url": "anh/2025-amway-4.webp", "type": "image", "w": 1350, "h": 1800}], "lon": false, "led": false, "fx": false, "ord": 2025089},
    {"ten": "Rhyder Concert", "nghe": "dj", "nam": "2024", "diaDiem": "", "vaiTro": "", "moTa": "", "video": "", "media": [{"url": "anh/2024-rhyder-1.webp", "type": "image", "w": 1800, "h": 832}, {"url": "anh/2024-rhyder-2.webp", "type": "image", "w": 1800, "h": 1200}, {"url": "anh/2024-rhyder-3.webp", "type": "image", "w": 1350, "h": 1800}, {"url": "anh/2024-rhyder-4.webp", "type": "image", "w": 1350, "h": 1800}, {"url": "anh/2024-rhyder-5.webp", "type": "image", "w": 1800, "h": 1350}, {"url": "anh/2024-rhyder-6.webp", "type": "image", "w": 1350, "h": 1800}, {"url": "anh/2024-rhyder-7.webp", "type": "image", "w": 1350, "h": 1800}, {"url": "anh/2024-rhyder-8.webp", "type": "image", "w": 1350, "h": 1800}], "lon": true, "led": false, "fx": false, "ord": 2024099},
    {"ten": "Pepsi Anniversary 30 Years", "nghe": "dj", "nam": "2024", "diaDiem": "", "vaiTro": "", "moTa": "", "video": "", "media": [{"url": "anh/2024-pepsi-30-1.webp", "type": "image", "w": 1350, "h": 1800}, {"url": "anh/2024-pepsi-30-2.webp", "type": "image", "w": 1800, "h": 1350}, {"url": "anh/2024-pepsi-30-3.webp", "type": "image", "w": 1350, "h": 1800}, {"url": "anh/2024-pepsi-30-4.webp", "type": "image", "w": 1350, "h": 1800}, {"url": "anh/2024-pepsi-30-5.webp", "type": "image", "w": 1350, "h": 1800}], "lon": false, "led": false, "fx": false, "ord": 2024098},
    {"ten": "Artisan Fest", "nghe": "dj", "nam": "2024", "diaDiem": "", "vaiTro": "", "moTa": "", "video": "", "media": [{"url": "anh/2024-artisan-fest-1.webp", "type": "image", "w": 1800, "h": 1200}, {"url": "anh/2024-artisan-fest-2.webp", "type": "image", "w": 1800, "h": 1200}, {"url": "anh/2024-artisan-fest-3.webp", "type": "image", "w": 1350, "h": 1800}], "lon": false, "led": false, "fx": false, "ord": 2024097},
    {"ten": "HUFI Dance Fest", "nghe": "dj", "nam": "2024", "diaDiem": "", "vaiTro": "", "moTa": "", "video": "", "media": [{"url": "anh/2024-hufi-1.webp", "type": "image", "w": 1800, "h": 1200}, {"url": "anh/2024-hufi-2.webp", "type": "image", "w": 1800, "h": 1200}], "lon": false, "led": false, "fx": false, "ord": 2024096},
    {"ten": "Netcompany Outing", "nghe": "dj", "nam": "2024", "diaDiem": "", "vaiTro": "", "moTa": "", "video": "", "media": [{"url": "anh/2024-netcompany-1.webp", "type": "image", "w": 1414, "h": 941}], "lon": false, "led": false, "fx": false, "ord": 2024095},
    {"ten": "Droppii", "nghe": "dj", "nam": "2024", "diaDiem": "", "vaiTro": "", "moTa": "", "video": "", "media": [{"url": "anh/2024-droppii-1.webp", "type": "image", "w": 1800, "h": 1350}, {"url": "anh/2024-droppii-2.webp", "type": "image", "w": 1800, "h": 1350}, {"url": "anh/2024-droppii-3.webp", "type": "image", "w": 1800, "h": 1350}, {"url": "anh/2024-droppii-4.webp", "type": "image", "w": 1800, "h": 1350}], "lon": false, "led": false, "fx": false, "ord": 2024094},
    {"ten": "TNG Sparkling Night", "nghe": "dj", "nam": "2019", "diaDiem": "", "vaiTro": "", "moTa": "", "video": "", "media": [{"url": "anh/2019-tng-1.webp", "type": "image", "w": 1800, "h": 1200}, {"url": "anh/2019-tng-2.webp", "type": "image", "w": 828, "h": 552}], "lon": false, "led": false, "fx": false, "ord": 2019099},
    {"ten": "NTTU Open Day", "nghe": "dj", "nam": "2019", "diaDiem": "", "vaiTro": "", "moTa": "", "video": "", "media": [{"url": "anh/2019-nttu-1.webp", "type": "image", "w": 1800, "h": 1200}, {"url": "anh/2019-nttu-2.webp", "type": "image", "w": 1800, "h": 1200}, {"url": "anh/2019-nttu-3.webp", "type": "image", "w": 1200, "h": 1800}], "lon": false, "led": false, "fx": false, "ord": 2019098}
  ],

  // Hành trình: dự án có "nam" tự vào đúng năm; "moc" là các cột mốc viết thêm.
  hanhTrinh: {
    tieuDe: "Through the years",
    moTa: "DJ, VJ LED, visual và thiết kế là bốn công việc riêng, được làm song song qua từng năm.",
    goiY: ["Through the years", "Những năm làm nghề", "Hành trình qua từng năm", "Mỗi năm một dấu ấn", "Công việc qua từng năm", "Chặng đường đã qua"],
    moc: [
    ]
  },

  // goi: số điện thoại (nút Gọi, SMS); zalo: số hoặc link, trống thì dùng số điện thoại
  lienHe: { goi: "", zalo: "", facebook: "", tiktok: "", email: "", khuVuc: "" }
};
