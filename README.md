# 🚀 KOCity — Nền tảng Kết nối Nano/Micro KOC & Nhãn hàng (Mẫu 0đ & Affiliate TikTok Shop)

> **Website Production:** [https://kocity.io.vn](https://kocity.io.vn)  
> **Repository:** [anhQuynh-42/kochubggstudionew](https://github.com/anhQuynh-42/kochubggstudionew)  
> **Tech Stack:** React 19 • TypeScript 5.8 • Vite 6 • Tailwind CSS v4 • Supabase • Google Sheets Live Sync • n8n AI/Automation Workflows • Google GenAI (Gemini) • Looker Studio BI

---

## 📌 Đóng gói Bài Tập Lớn (BTL) — Đầy đủ 4 Hạng mục Trọng tâm

| STT | Hạng mục nộp BTL | Tài liệu chính | Thư mục / Mã nguồn liên quan |
| :---: | :--- | :--- | :--- |
| **1** | **AI Prompt Engineering** *(xây Website KOCity & xây AI Agents)* | 👉 [docs/AI_PROMPT_ENGINEERING.md](docs/AI_PROMPT_ENGINEERING.md)<br>👉 [docs/prompts-xay-web/00_README.md](docs/prompts-xay-web/00_README.md) | [CLAUDE.md](CLAUDE.md), [docs/prompts-xay-web/](docs/prompts-xay-web/), [KocityAiChatWidget.tsx](src/site/components/KocityAiChatWidget.tsx) |
| **2** | **Bộ 10 AI Skills** *(10 Skills chuyên biệt + 18 tài liệu tham chiếu)* | 👉 [SKILL.md](SKILL.md)<br>👉 [docs/AI_SKILLS_BTL.md](docs/AI_SKILLS_BTL.md) | [.agents/skills/](.agents/skills/) *(đủ 10/10 thư mục Skill)* |
| **3** | **AI Prompt Workflow n8n** *(8 Workflows + 2 Apps Scripts + Prompts)* | 👉 [docs/AI_PROMPT_WORKFLOW_N8N.md](docs/AI_PROMPT_WORKFLOW_N8N.md) | `kocity_*.n8n`, `kocity_*.json`, `google_apps_script_*.gs` |
| **4** | **Toàn bộ dữ liệu báo cáo hệ sinh thái** *(GA4, Website, Facebook, TikTok, Threads, Zalo)* | 👉 [docs/bao-cao-he-sinh-thai/BAO_CAO_HE_SINH_THAI_KOCITY.md](docs/bao-cao-he-sinh-thai/BAO_CAO_HE_SINH_THAI_KOCITY.md) | [docs/bao-cao-he-sinh-thai/data/](docs/bao-cao-he-sinh-thai/data/), [AdminBIAnalyticsTab.tsx](src/components/AdminBIAnalyticsTab.tsx) |

---

## 📊 Tóm tắt Kết quả Hệ sinh thái Thực tế (Cập nhật `03/12/2026`)

- **Google Analytics & Website (`kocity.io.vn`):** **17.560 lượt xem** (`439` active users mới nhất; `770` users & `11.000` sự kiện 90 ngày), **541 lượt KOC đăng ký** (`466` kênh độc nhất), **464 đơn đăng ký mẫu** trên **9 Brand** (*Cỏ Mềm, Goojodoq, Bielenda, Happy Skin, Tranyoo, Hương Mcare, Lysmilego, Visecret, Ví.Plus*).
- **Threads (`@kocity_booking`):** **17.445 views** (`8.442` người xem, `218` tương tác) — **Kênh Dẫn Lead #1** chiếm **`93,68%`** tổng views MXH.
- **Facebook (`KOCity Việt Nam`):** **789 views** (`194` lượt truy cập trang, `+35` followers mới, **ER `4,82%`** cao nhất MXH, `68` phiên về web).
- **TikTok (`@kocityvn` + 88 Video KOC Cỏ Mềm):** Kênh chính `387` views (`ER 3,88%`); mạng lưới **88 video KOC Cỏ Mềm** đạt **`201.815` tổng views** & **`2.846` tương tác** (*Đợt 1: `188.623` views / 59 clip — TB `3.197` views/clip; Đợt 2: `13.192` views / 29 clip*).
- **Zalo Community (`Group Zalo KOCity`):** **329 thành viên KOC active**, kéo **130 phiên truy cập GA4** về web (nguồn #2), bảo chứng tỷ lệ trả video **83,3%** (Đợt 1) & **80,6%** (Đợt 2).

---

## 🧩 Hệ thống 8 n8n Workflows & 2 Google Apps Scripts

| File | Chức năng chính |
| :--- | :--- |
| [kocity_tracking_koc_sample_workflow.n8n](kocity_tracking_koc_sample_workflow.n8n) | Bắt tín hiệu realtime khi 68 KOC bấm nhận mẫu trên web → báo tiến độ Telegram |
| [kocity_comem_hashtag_apify_workflow.n8n](kocity_comem_hashtag_apify_workflow.n8n) | Quét 4 hashtag `#comem #comemhomelab #adfi #kocity` qua Apify → đối chiếu 68 KOC duyệt → Telegram |
| [kocity_auto_tiktok_crawler_workflow.n8n](kocity_auto_tiktok_crawler_workflow.n8n) | Quét trực tiếp kênh TikTok công khai 0đ (so sánh mốc `videoCount`) |
| [kocity_email_confirmation_workflow.n8n](kocity_email_confirmation_workflow.n8n) | Tự động gửi Email HTML xác nhận về Gmail của KOC khi đăng ký chiến dịch |
| [kocity_koc_approval_email_workflow.json](kocity_koc_approval_email_workflow.json) | Gửi Email thông báo kết quả Duyệt gửi mẫu / Từ chối (hỗ trợ duyệt hàng loạt) |
| [kocity_sheets_to_email_workflow.n8n](kocity_sheets_to_email_workflow.n8n) | Trigger dòng mới từ Sheet `Data đăng ký mẫu` → gửi Gmail xác nhận |
| [kocity_sync_5_channels_to_sheets_workflow.json](kocity_sync_5_channels_to_sheets_workflow.json) | Đồng bộ số liệu 5 kênh hệ sinh thái về tab `BI_He_Sinh_Thai` |
| [kocity_sync_social_channels_workflow.json](kocity_sync_social_channels_workflow.json) | Đồng bộ chỉ số mạng xã hội định kỳ cho Admin BI |
| [google_apps_script_data_dang_ky_mau.gs](google_apps_script_data_dang_ky_mau.gs) | Chuẩn hóa 9 cột `Sheet tổng` & đồng bộ tự động toàn bộ 9 tab Brand |
| [google_apps_script_kocity_all_in_one.gs](google_apps_script_kocity_all_in_one.gs) | Apps Script 24/7 nhận POST BI & dự phòng bắn Telegram |

---

## 🛠️ Hướng dẫn chạy & tự động kiểm thử Project (0 lỗi)

```bash
# 1. Cài đặt dependencies
npm install

# 2. Chạy website local (http://localhost:3000)
npm run dev

# 3. Kiểm tra tự động toàn bộ 4 phần BTL, 10 AI Skills, SEO/GEO & TypeScript
npm run lint
npm run check:seo
npm run verify:btl

# 4. Build bản production
npm run build
```

---

## 🔐 Bảo mật
- Tuyệt đối không lưu API Token cá nhân (Apify Token, Telegram Bot Token, Supabase Service Key) trong mã nguồn Git.
- Các file cấu hình local chứa secret (`*_local.json`, `.env`) được loại trừ qua `.gitignore`.
