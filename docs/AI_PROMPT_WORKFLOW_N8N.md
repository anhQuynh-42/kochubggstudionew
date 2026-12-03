# 🤖 AI Prompt Workflow n8n — Hệ thống Tự động hóa & AI Agents KOCity

> **Hạng mục (3) trong Bài Tập Lớn (BTL) KOCity**  
> **Nền tảng vận hành:** n8n Cloud (`thanhloc2005.app.n8n.cloud`) • n8n Local (`localhost:5678`) • Google Apps Script • Apify • Telegram Bot API • Gmail OAuth2 • Google Sheets CSV Public API

---

## 1. Kiến trúc tổng thể Hệ thống Workflow n8n KOCity

```mermaid
flowchart TB
    Web["🌐 Website KOCity (kocity.io.vn)<br/>ApplySheet + BlogContentRenderer + AdminView"]
    Sheets["📊 Google Sheets<br/>(Data đăng ký mẫu • 3 đợt Cỏ Mềm • BI_He_Sinh_Thai)"]
    TikTok["🎬 TikTok Public & Apify<br/>(#comem #comemhomelab #adfi #kocity)"]

    Web -->|"POST keepalive (no-cors)"| W1["1. Tracking 68 KOC bấm nhận mẫu"]
    Web -->|"POST keepalive (no-cors)"| W2["2. Gửi Email xác nhận KOC đăng ký"]
    Web -->|"POST duyệt / từ chối hàng loạt"| W3["3. Gửi Email kết quả Duyệt/Từ chối"]
    Web -->|"POST Apps Script"| GS1["Google Apps Script<br/>Chuẩn hóa 9 cột Sheet tổng & Tab Brand"]

    Sheets -->|"CSV công khai 0đ (RFC-4180)"| W4["4. Quét Video Cỏ Mềm theo Hashtag (Apify Free)"]
    Sheets -->|"CSV công khai 0đ (RFC-4180)"| W5["5. Theo dõi Kênh TikTok 0đ (Video Delta)"]
    TikTok --> W4
    TikTok --> W5

    W6["6. Đồng bộ 5 kênh Hệ sinh thái"] -->|"POST JSON"| GS2["Apps Script All-in-One"] --> Sheets

    W1 --> TG["📣 Telegram Admin Group (-5348405193)"]
    W4 --> TG
    W5 --> TG
    W2 --> GM["✉️ Gmail KOC"]
    W3 --> GM
```

---

## 2. Danh mục đầy đủ 11 n8n Workflows (trong [`n8n-workflows/`](../n8n-workflows/)) & 2 Google Apps Scripts

| STT | File trong `n8n-workflows/` | Vai trò nghiệp vụ | Trigger | Công nghệ / Tích hợp |
| :---: | :--- | :--- | :--- | :--- |
| **1** | [`1_kocity_gemini_ai_assistant.json`](../n8n-workflows/1_kocity_gemini_ai_assistant.json) | Trợ lý AI Gemini ("Miu") tư vấn nhận mẫu 0đ & tự động sinh kịch bản TikTok 60s cho KOC | Webhook `POST` (`/webhook/kocity-ai-chat`) | `KocityAiChatWidget.tsx` → n8n → Google Gemini LLM |
| **2** | [`2_kocity_video_sla_deadline.json`](../n8n-workflows/2_kocity_video_sla_deadline.json) | Tự động hóa theo dõi hạn SLA 5–7 ngày & giục KOC nộp link video nghiệm thu | Schedule Trigger | Supabase / Sheets → Filter SLA → Notification |
| **3** | [`3_kocity_koc_crm_auto_vetting.json`](../n8n-workflows/3_kocity_koc_crm_auto_vetting.json) | Tự động hóa xét duyệt hồ sơ KOC & đồng bộ dữ liệu sang hệ thống KOC CRM | Webhook / Trigger | Scoring Logic → Supabase CRM Sync |
| **4** | [`4_kocity_tracking_koc_sample_telegram.json`](../n8n-workflows/4_kocity_tracking_koc_sample_telegram.json) | Bắt tín hiệu realtime khi 68 KOC bấm nhận mẫu Cỏ Mềm trên `kocity.io.vn`, chống trùng lặp qua `staticData`, báo tiến độ `X/68 KOC` | Webhook `POST`/`GET` (`/webhook/koc-sample-claim`) | `BlogContentRenderer.tsx` (`fetch keepalive`) → n8n → Telegram HTML |
| **5** | [`5_kocity_comem_hashtag_apify_crawler.json`](../n8n-workflows/5_kocity_comem_hashtag_apify_crawler.json) | Quét 4 hashtag `#comem`, `#comemhomelab`, `#adfi`, `#kocity` qua Apify Free, đối chiếu đúng 68 KOC `Brand duyệt = TRUE` từ Sheet CSV (0đ) & báo Telegram | Schedule `12h & 20h` + Manual Trigger | Google Sheets CSV + Apify `clockworks~tiktok-scraper` + Telegram |
| **6** | [`6_kocity_auto_tiktok_free_crawler.json`](../n8n-workflows/6_kocity_auto_tiktok_free_crawler.json) | Quét trực tiếp 68 trang TikTok công khai hoàn toàn 0đ (so sánh mốc `videoCount` qua `__UNIVERSAL_DATA_FOR_REHYDRATION__`), chống chặn bằng `Wait 1.5s` | Schedule `12h & 20h` + Manual Trigger | Google Sheets CSV + `splitInBatches` v3 + Wait + Telegram |
| **7** | [`7_kocity_email_confirmation_koc.json`](../n8n-workflows/7_kocity_email_confirmation_koc.json) | Tự động gửi Email HTML xác nhận đăng ký chiến dịch thành công về thẳng hộp thư của KOC sau 2–3 giây | Webhook `POST` (`/webhook/kocity-application-registered`) | `ApplySheet.tsx` → n8n Code HTML → Gmail OAuth2 |
| **8** | [`8_kocity_koc_approval_reject_email.json`](../n8n-workflows/8_kocity_koc_approval_reject_email.json) | Gửi Email thông báo kết quả **Duyệt gửi mẫu (kèm mã vận đơn GHTK)** hoặc **Từ chối (kèm feedback)** khi Admin duyệt đơn lẻ hoặc duyệt hàng loạt | Webhook `POST` (`/webhook/kocity-koc-email`) | `AdminView.tsx` + `kocEmailWorkflowService.ts` → n8n → Gmail / SMTP |
| **9** | [`9_kocity_sheets_to_email_trigger.json`](../n8n-workflows/9_kocity_sheets_to_email_trigger.json) | Lắng nghe dòng đăng ký mới thêm vào Google Sheet `Data đăng ký mẫu` và gửi đúng 1 Gmail xác nhận | Google Sheets Trigger (`rowAdded`) | Google Sheets Trigger → Limit 1 → Gmail |
| **10** | [`10_kocity_sync_5_channels_bi_sheets.json`](../n8n-workflows/10_kocity_sync_5_channels_bi_sheets.json) | Thu thập chỉ số 5 kênh (TikTok, Facebook, Threads, Zalo, Website GA4) và đẩy tự động vào tab `BI_He_Sinh_Thai` | Schedule + Manual Trigger | Apify + Meta Graph API + Apps Script POST → Google Sheets |
| **11** | [`11_kocity_sync_social_channels.json`](../n8n-workflows/11_kocity_sync_social_channels.json) | Đồng bộ số liệu 5 kênh mạng xã hội KOCity vào Supabase phục vụ Admin BI Dashboard | Schedule + Manual Trigger | HTTP Request → Code Normalize → Supabase |
| **GS1** | [`google_apps_script_data_dang_ky_mau.gs`](../google_apps_script_data_dang_ky_mau.gs) | Chuẩn hóa 9 cột chuẩn cho `Sheet tổng` & tự động đồng bộ toàn bộ 9 tab Brand (*Cỏ Mềm, Tranyoo, Goojodoq, Bielenda, Happy Skin...*), ghi đơn mới từ web vào cả 2 nơi | `doPost(e)` + `dongBoTatCaTabBrandTuSheetTong()` | Google Apps Script Web App |
| **GS2** | [`google_apps_script_kocity_all_in_one.gs`](../google_apps_script_kocity_all_in_one.gs) | Cầu nối 24/7 (0đ): nhận POST dữ liệu `BI_He_Sinh_Thai` từ n8n & dự phòng bắn Telegram khi KOC bấm nhận mẫu | `doGet(e)` + `doPost(e)` | Google Apps Script + `UrlFetchApp` Telegram |

---

## 3. Bộ AI Prompt Engineering dùng để tạo & tối ưu các n8n Workflows

### Prompt 1 — Thiết kế Workflow Tracking 68 KOC Bấm Nhận Mẫu Realtime (`kocity_tracking_koc_sample_workflow.n8n`)
```text
Vai trò: n8n Automation Architect cho dự án KOCity (kocity.io.vn).
Mục tiêu: Tạo workflow n8n JSON chuẩn để nhận tín hiệu ngay khi 1 trong 68 KOC Cỏ Mềm bấm link nhận mẫu trên website.
Yêu cầu kỹ thuật:
1. Tạo 2 node Webhook (`POST` và `GET`) cùng path `koc-sample-claim`, `responseMode: "onReceived"`.
2. Code Node xử lý dữ liệu:
   - Hỗ trợ đọc cả `item.query` lẫn `item.body`.
   - Nạp sẵn 8 KOC đã bấm trước đó vào `$getWorkflowStaticData('global').claimedKocs` (không trùng lặp, không phân biệt hoa thường).
   - Làm sạch TikTok handle (loại bỏ `https://www.tiktok.com/@`, `@www...`, dấu `@`).
   - Hỗ trợ reset danh sách bằng tham số `?reset=true`.
   - Tính tiến độ `totalUnique / 68` (%) và định dạng tin nhắn HTML Telegram rõ ràng.
3. Node Telegram gửi về `chatId: "-5348405193"`, `parse_mode: "HTML"`, tắt `appendAttribution`.
Đầu ra: JSON workflow hợp lệ 100%, import trực tiếp vào n8n Cloud không lỗi schema.
```

### Prompt 2 — Thiết kế Workflow Quét Video Cỏ Mềm Chuẩn Hashtag Tiết Kiệm Credit (`kocity_comem_hashtag_apify_workflow.n8n`)
```text
Vai trò: Growth & Scraping Automation Engineer trên n8n Cloud.
Bài toán: Theo dõi 68 KOC Cỏ Mềm đã được Brand duyệt (`Brand duyệt KOC = TRUE`). Chỉ báo Telegram khi KOC đăng ĐÚNG video về Cỏ Mềm (tuyệt đối không báo nhầm video quảng cáo cho brand khác) và phải tối ưu chi phí trong gói Free $5/tháng của Apify.
Thiết kế bắt buộc:
1. Trigger: Schedule `0 12,20 * * *` (12h & 20h hàng ngày) + Manual Trigger.
2. Không dùng Google Sheets OAuth (tránh lỗi xác thực) -> dùng HTTP Request GET tải trực tiếp CSV công khai từ `gid=557155338`.
3. Code Node parse CSV chuẩn RFC-4180 (hỗ trợ ô có xuống dòng trong ngoặc kép), lọc đúng dòng `Brand duyệt KOC = TRUE`, tạo `kocMap` lưu tên sản phẩm từng KOC đã nhận.
4. Thay vì quét 68 profile (tốn nhiều credit), gọi Apify `clockworks~tiktok-scraper` quét 4 hashtag `["comem", "comemhomelab", "adfi", "kocity"]` (`resultsPerPage: 15`, `Authentication: None`, truyền `token` qua Query Parameter để tránh lỗi Simplified Custom Auth).
5. Code Node đối chiếu 2 lớp: tác giả `authorMeta.name` phải nằm trong `kocMap` 68 KOC VÀ caption/hashtag khớp từ khóa Cỏ Mềm; lọc trùng video bằng `staticData.detectedVideoIds`; escape HTML (`&`, `<`, `>`) rồi bắn Telegram.
```

### Prompt 3 — Thiết kế Workflow Quét Kênh TikTok 0đ Không Cần API Trả Phí (`kocity_auto_tiktok_crawler_workflow.n8n`)
```text
Vai trò: n8n Workflow Engineer.
Mục tiêu: Xây dựng workflow theo dõi 68 KOC Cỏ Mềm hoàn toàn 0đ không dùng Apify hay dịch vụ có Cloudflare challenge.
Yêu cầu kỹ thuật:
1. Tải CSV 68 KOC `Brand duyệt = TRUE` từ Google Sheet công khai.
2. Dùng `splitInBatches` v3 (`batchSize: 1`) lặp từng KOC — lưu ý nối đúng output `main[1]` là `loop` và `main[0]` là `done`.
3. Gọi GET `https://www.tiktok.com/@{{ encodeURIComponent($json.kocHandle) }}` với `User-Agent` Chrome chuẩn và `onError: "continueRegularOutput"` để 1 kênh lỗi không làm dừng vòng lặp.
4. Trích xuất `videoCount` từ script `__UNIVERSAL_DATA_FOR_REHYDRATION__`, so sánh với mốc lưu trong `$getWorkflowStaticData('global').kocVideoCounts`. Lần đầu lưu mốc & gửi 1 tin xác nhận ở nhánh `done`; từ lần sau nếu `videoCount > prevCount` thì báo Telegram; chèn node `Wait 1.5s` trước khi quay lại vòng lặp chống chặn IP.
```

### Prompt 4 — Thiết kế Workflow Gửi Email Xác Nhận Đăng Ký & Email Duyệt/Từ Chối Hàng Loạt (`kocity_email_confirmation_workflow.n8n` & `kocity_koc_approval_email_workflow.json`)
```text
Vai trò: Full-stack n8n & Email Automation Engineer.
Mục tiêu: Khi KOC nộp đơn tại `ApplySheet.tsx` hoặc khi Admin bấm Duyệt/Từ chối hàng loạt tại `AdminView.tsx`, hệ thống tự động gửi Email HTML chuyên nghiệp về Gmail của KOC.
Yêu cầu kỹ thuật:
1. Frontend dùng `fetch(webhookUrl, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) })` để tránh lỗi CORS preflight trên mọi trình duyệt.
2. Code Node trong n8n phải tự động parse được cả `body` dạng Object (`application/json`) lẫn String (`text/plain`).
3. Validate địa chỉ email hợp lệ bằng regex; nếu email không hợp lệ thì dừng êm (`return []`), không làm crash node Gmail.
4. Escape HTML toàn bộ trường nhập từ người dùng để chống HTML injection; dùng Gmail OAuth2 node gửi template gradient chuẩn nhận diện KOCity `#6366f1 -> #ec4899`.
```

### Prompt 5 — Thiết kế Workflow Đồng Bộ 5 Kênh Hệ Sinh Thái & Google Apps Script (`kocity_sync_5_channels_to_sheets_workflow.json` + `google_apps_script_data_dang_ky_mau.gs`)
```text
Vai trò: Data Pipeline & BI Automation Engineer.
Nhiệm vụ:
1. Thiết kế workflow n8n đồng bộ chỉ số 5 kênh (Website GA4, TikTok, Facebook Meta API, Threads Apify, Zalo) và đẩy về Google Sheet tab `BI_He_Sinh_Thai` thông qua Google Apps Script Web App POST (0đ, không cần cấu hình Google Cloud Service Account).
2. Thiết kế Google Apps Script cho Sheet `Data đăng ký mẫu` gồm 2 hàm:
   - `dongBoTatCaTabBrandTuSheetTong()`: Chuẩn hóa toàn bộ 9 tab Brand về đúng thứ tự 9 cột chuẩn từ `Sheet tổng`, giữ nguyên số 0 đầu SĐT.
   - `doPost(e)`: Nhận đơn mới từ website `kocity.io.vn`, tự động ghi đồng thời vào `Sheet tổng` và tab Brand tương ứng theo từ khóa nhận diện không dấu.
```

---

## 4. Kỹ thuật chống lỗi thực chiến (Engineering Lessons Learned)

| Lỗi thực tế gặp phải | Nguyên nhân gốc | Giải pháp Prompt & Code đã áp dụng |
| :--- | :--- | :--- |
| `Simplified Custom Auth: Couldn't connect` khi gọi Apify | n8n Cloud kiểm tra Test URL của Custom Auth sai định dạng | Chuyển sang `Authentication: None` và truyền `token` ở Query Parameters |
| Trình duyệt / Zalo chặn `<a ping="...">` không bắn webhook | Chính sách bảo mật trình duyệt di động chặn thuộc tính `ping` & cache cũ trên Supabase | Thay bằng event delegation `fetch keepalive` + tự nâng cấp URL cũ trong [`BlogContentRenderer.tsx`](../src/site/components/BlogContentRenderer.tsx) |
| Node Code lỗi khi trình duyệt gửi `no-cors` | Browser `no-cors` gửi `Content-Type: text/plain` làm `item.body` là String thay vì Object | Parse an toàn `typeof body === 'string' ? JSON.parse(body) : body` trong mọi workflow Webhook |
| CSV Google Sheets bị vỡ dòng khi ô có ký tự xuống dòng | Dùng `.split('\n')` đơn giản cắt nhầm nội dung trong dấu ngoặc kép | Viết bộ phân tích CSV chuẩn **RFC-4180** trong toàn bộ Code Nodes & `AdminBIAnalyticsTab.tsx` |
| Dòng `0,0,0,0` từ n8n xóa mất số liệu thật của Threads/FB trên BI | Một số nguồn API trả `0` khi token hết hạn | Frontend BI chỉ ghi đè khi `followers > 0 \|\| views > 0 \|\| engagements > 0` |
| Duyệt nhiều KOC cùng lúc bị ghi đè state React | Gọi vòng lặp `handleUpdateStatus` đọc state `applications` cũ liên tiếp | Viết hàm `handleBatchUpdateApplications` gom cập nhật 1 lần duy nhất trong [`AdminView.tsx`](../src/components/AdminView.tsx) |
