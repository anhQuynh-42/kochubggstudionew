# 📊 Báo Cáo Tổng Hợp Dữ Liệu Hệ Sinh Thái KOCity (6 Nền Tảng)

> **Hạng mục (4) trong Bài Tập Lớn (BTL) KOCity**  
> **Phạm vi báo cáo:** Google Analytics (GA4) • Website (`kocity.io.vn`) • Facebook (`KOCity Việt Nam`) • TikTok (`@kocityvn` & 88 Video KOC Cỏ Mềm) • Threads (`@kocity_booking`) • Zalo Community (`Group Zalo KOCity`)  
> **Thời điểm tổng hợp & kiểm chứng dữ liệu live:** `03/12/2026`  
> **Dữ liệu nguồn đính kèm (máy đọc được):**
> - Snapshot 5 kênh CSV: [`data/bi_he_sinh_thai_snapshot.csv`](data/bi_he_sinh_thai_snapshot.csv)
> - Dữ liệu tổng hợp JSON (KPIs + 6 kênh + 3 đợt Cỏ Mềm + 88 Video Audit): [`data/ecosystem_kpis_summary.json`](data/ecosystem_kpis_summary.json)
> - Dữ liệu quét thực tế 88 video TikTok Cỏ Mềm Đợt 1 & Đợt 2 (JSON): [`data/comem_wave1_wave2_video_audit.json`](data/comem_wave1_wave2_video_audit.json)
> - Danh sách thực tế 68 KOC nhận mẫu 0đ Cỏ Mềm Campaign mới (CSV): [`data/koc_68_danh_sach_nhan_mau_cap_nhat.csv`](data/koc_68_danh_sach_nhan_mau_cap_nhat.csv)

---

## 1. Bảng Điều Khiển Tổng Quan Toàn Hệ Sinh Thái (Executive Summary)

| Nền tảng / Nguồn dữ liệu | Tài khoản / Địa chỉ | Chỉ số Tiếp cận (Views / Sessions) | Quy mô Tệp (Users / Followers / TV) | Tương tác & Chuyển đổi | Vai trò cốt lõi trong phễu KOCity |
| :--- | :--- | :---: | :---: | :---: | :--- |
| **1. Google Analytics (GA4)** | `kocity.io.vn` (90 ngày) | **17.560 views** *(sync 01/12)*<br>**11.000 sự kiện** | **770** người dùng (90d)<br>**439** users kỳ mới nhất | Nguồn #1: Organic Social (**232**)<br>Nguồn #2: Zalo (**130**), #3: FB (**68**) | Đo lường hành vi & chuyển đổi KOC về nền tảng |
| **2. Website KOCity** | [kocity.io.vn](https://kocity.io.vn) | **464** đơn đăng ký mẫu trực tiếp (9 Brand) | **541** lượt KOC đăng ký<br>(**466** kênh TikTok độc nhất) | **636** hồ sơ xét duyệt Cỏ Mềm<br>**176** Brand duyệt · **164** ADFI | Trung tâm tiếp nhận đơn, lưu trữ hồ sơ & Admin BI |
| **3. Threads** | [@kocity_booking](https://www.threads.net/@kocity_booking) | 🔥 **17.445 views** *(90d)*<br>**8.442** người xem | **13** followers *(+13, +260%)* | **218** tương tác<br>ER/Views: **1,25%** · ER/Reach: **2,58%** | 🥇 **Kênh DẪN LEAD #1** *(93,68% views 3 kênh MXH)* |
| **4. Facebook** | [KOCity Việt Nam](https://www.facebook.com/profile.php?id=61595490457487) | **789 views** *(28d)*<br>**194** lượt truy cập trang (+708%) | **41** followers *(+35 mới)* | **38** tương tác (**ER: 4,82%** — cao nhất)<br>**76%** người xem mới · **68** phiên về Web | 📣 Kênh nuôi dưỡng, xây Social Proof & kéo traffic |
| **5. TikTok** | [@kocityvn](https://www.tiktok.com/@kocityvn) + Mạng lưới KOC | Kênh chính: **387 views**<br>88 Video KOC: **201.815 views** | Kênh chính: **4** followers<br>**89** video KOC Cỏ Mềm nghiệm thu | Kênh chính: **15** tương tác (**ER: 3,88%**)<br>88 Video KOC: **2.846** tương tác | 🎬 Nền tảng tạo độ phủ Viral & bán hàng Affiliate |
| **6. Zalo Community** | [Group Zalo KOCity](https://zalo.me/g/cjenmz664) | **130 phiên** kéo trực tiếp về Web (GA4) | 🔥 **329 thành viên KOC**<br>*(gấp 8× FB, gấp 25× Threads)* | **39,5%** thành viên vào web<br>Tỷ lệ KOC trả bài đạt **80,6% – 83,3%** | 🎯 **Kênh CHUYỂN ĐỔI & GIỮ CHÂN KOC #1** |

---

## 2. Phân Tích Chi Tiết Từng Nền Tảng Trong Hệ Sinh Thái

### 2.1. Google Analytics (GA4 — `kocity.io.vn`)
- **Lưu lượng & Hoạt động:**
  - Tổng lượt xem đồng bộ mới nhất (`01/12/2026`): **`17.560` views**, **`439` người dùng hoạt động**.
  - Giai đoạn 90 ngày cao điểm chiến dịch: **`770` người dùng**, **`11.000` sự kiện tương tác** (chủ yếu đến từ **Việt Nam: 739 người dùng**).
- **Cơ cấu nguồn phiên truy cập hàng đầu (Traffic Acquisition):**
  1. **Organic Social (chủ đạo từ Threads):** `232` phiên (`47,2%`)
  2. **Zalo Community:** `130` phiên (`26,4%`)
  3. **Facebook:** `68` phiên (`13,8%`)
  4. **Direct (Truy cập trực tiếp):** `62` phiên (`12,6%`)

### 2.2. Website KOCity (`kocity.io.vn`) — Dữ Liệu Đơn Đăng Ký & 9 Thương Hiệu
Dữ liệu đồng bộ live từ 3 Google Sheets vận hành thực tế:
- **File KOC Đăng Ký Hệ Thống (`1oDyaZtnnVIe5Nv6sAsolml2-w-1m_-UZ8spKSDmrS1M`):** **`541`** lượt đăng ký (**`466`** kênh TikTok độc nhất).
- **File Data Đăng Ký Mẫu Trên Website (`13QyPjS4BPRrrd6-_1eOM7BN0RhUENoJpzImhBENsu7o`):** **`464`** đơn hợp lệ phân bổ trên **9 nhãn hàng đối tác**:

| STT | Nhãn hàng (Brand) | Số đơn KOC đăng ký trên Website | Tỷ trọng (%) |
| :---: | :--- | :---: | :---: |
| 1 | **Cỏ Mềm Homelab** *(3 đợt chiến dịch)* | **82** *(+ 636 lượt xét duyệt trên Sheet riêng)* | 17,7% |
| 2 | **Goojodoq Việt Nam** *(Tech & Lifestyle — HH 9%)* | **80** | 17,2% |
| 3 | **Toptotoes x Bielenda** *(Dược mỹ phẩm Ba Lan — HH 11%)* | **78** | 16,8% |
| 4 | **Happy Skin** *(Mặt nạ Cà phê Sữa)* | **59** | 12,7% |
| 5 | **Tranyoo Việt Nam** *(Phụ kiện Tech — HH 9%)* | **51** | 11,0% |
| 6 | **Hương Mcare** *(2 chiến dịch)* | **48** | 10,3% |
| 7 | **Redubeauty x Lysmilego** *(Tẩy trắng răng — HH 12%)* | **30** | 6,5% |
| 8 | **Visecret Bra** *(Fashion/Lifestyle — HH 10%)* | **18** | 3,9% |
| 9 | **Ví.Plus** | **13** | 2,8% |

### 2.3. Threads (`@kocity_booking`) — Kênh Dẫn Lead #1
- **Lượt xem (90 ngày):** **`17.445` views** — chiếm **`93,68%`** tổng lượt xem của cả 3 kênh MXH (Threads + Facebook + TikTok = `18.621` views).
- **Độ phủ & Tần suất lặp:** Tiếp cận **`8.442` người xem**, trung bình **`2,07` lượt xem/người**, đỉnh đạt **`3.500` views/ngày** với chi phí quảng cáo **0đ**.
- **Tương tác & Tăng trưởng:** **`218` lượt tương tác** (gấp **5,7×** Facebook và gấp **14,5×** TikTok); ER trên Views = **`1,25%`**, ER trên Reach = **`2,58%`**; Followers tăng **`+260%`** (`+13` mới).

### 2.4. Facebook (`KOCity Việt Nam` — Meta Business Suite, 28 ngày)
- **Lượt xem & Truy cập trang:** **`789` views** (`+1,1K%`), **`194` lượt truy cập Trang** (`+708,3%`), **`102` người xem**.
- **Tương tác dẫn đầu tỷ lệ:** **`38` tương tác** (`20` người mới · `18` follower) → **ER = `4,82%`** *(tỷ lệ tương tác/view cao nhất trong các kênh MXH)*.
- **Tệp khách hàng mới & Chuyển đổi Web:** **`76,0%`** lượt xem đến từ tệp KOC mới chưa theo dõi Trang (`24,0%` từ người theo dõi); kéo **`68` phiên** về `kocity.io.vn` (tương đương **`8,62%`** tổng lượt xem bấm về web).

### 2.5. TikTok — Kênh Thương Hiệu (`@kocityvn`) & Nghiệm Thu 88 Video KOC Cỏ Mềm
#### A. Kênh TikTok chính thức `@kocityvn`
- **Chỉ số hiện tại (giai đoạn khởi tạo):** **`387` views**, **`15` tương tác** (**ER = `3,88%`**), **`4` followers**.

#### B. Kết quả Quét thực tế 100% (`88/88` video độc nhất) Chiến dịch Cỏ Mềm Đợt 1 vs Đợt 2
| Chỉ số đo lường | **Cỏ Mềm Đợt 1** | **Cỏ Mềm Đợt 2** | **Campaign Mới** | **Tổng / Đánh giá** |
| :--- | :---: | :---: | :---: | :--- |
| **Tổng hồ sơ xét duyệt** | 190 | 307 | 139 | **636 hồ sơ** |
| **Brand duyệt KOC (`TRUE`)** | **72 KOC** (`37,9%`) | **36 KOC** (`11,7%`) | **68 KOC** (`48,9%`) | **176 KOC** (`27,7%`) |
| **ADFI duyệt Sample (`TRUE`)** | **68 mẫu** | **32 mẫu** | **64 mẫu** | **164 mẫu** (`93,2%`) |
| **Số KOC đã nộp video** | **60** (`59` link độc nhất) | **29** | *(đang gửi mẫu)* | **89 dòng (`88` video)** |
| **Tỷ lệ hoàn thành trả bài** | **83,3%** (`60/72`) | **80,6%** (`29/36`) | — | **> 80% trên cả 2 đợt** |
| **Tổng lượt xem TikTok** | 🔥 **188.623 views** (`93,46%`) | **13.192 views** (`6,54%`) | — | **201.815 views** *(Đợt 1 gấp 14,3×)* |
| **Trung bình Views / video** | **3.197 views/clip** | **455 views/clip** | — | **2.293 views/clip** *(Đợt 1 gấp 7,0×)* |
| **Tổng Tương tác (Tim/Cmt/Share)** | **2.350** (`1.341`/`691`/`318`) | **496** (`263`/`183`/`50`) | — | **2.846 tương tác** *(Đợt 1 gấp 4,7×)* |

#### Top 5 Video Viral Nhiều View Nhất — Cỏ Mềm Đợt 1
1. **`@linhlan633`** — **104.500 views** (`270` tim · `19` cmt · `17` share) — [Xem video](https://www.tiktok.com/@linhlan633/video/7711369843437522194)
2. **`@meemtom1010`** — **42.600 views** (`170` tim · `134` cmt · `40` share) — *[Set 20/10] Sữa Tắm & Kem Da Tay* — [Xem video](https://www.tiktok.com/@meemtom1010/video/7695426052247555349)
3. **`@meomeo_2569`** — **3.678 views** (`75` tim · `47` cmt · `9` share) — *[Set 20/10] Son Lụa Diễm & Cushion* — [Xem video](https://www.tiktok.com/@meomeo_2569/video/7696103167578213650)
4. **`@tiemnhahau99`** — **3.606 views** (`14` tim · `1` share) — *[Set 20/10] Sữa Tắm & Kem Da Tay* — [Xem video](https://www.tiktok.com/@tiemnhahau99/video/7696150718524198165)
5. **`@gia.nh.nemo`** — **3.276 views** (`14` tim · `4` cmt · `1` share) — *[Set 20/10] Sữa Tắm & Kem Da Tay* — [Xem video](https://www.tiktok.com/@gia.nh.nemo/video/7706536630827437320)

#### Top 5 Video Nhiều View Nhất — Cỏ Mềm Đợt 2
1. **`@tudonu11`** — **2.255 views** (`4` tim · `2` share) — [Xem video](https://www.tiktok.com/@tudonu11/video/7696444063146413333)
2. **`@chichichichii_`** — **1.644 views** (`14` tim · `7` cmt · `2` share) — [Xem video](https://www.tiktok.com/@chichichichii_/video/7695604446750887175)
3. **`@trntrc384`** — **1.115 views** (`7` tim · `2` cmt) — [Xem video](https://www.tiktok.com/@trntrc384/video/7698423964564983048)
4. **`@huyenshop1998`** — **851 views** (`9` tim · `3` cmt · `2` share) — [Xem video](https://www.tiktok.com/@huyenshop1998/video/7697066226228415765)
5. **`@meemsuapanda`** — **675 views** (`14` tim · `8` cmt) — [Xem video](https://www.tiktok.com/@meemsuapanda/video/7698366594308689153)

### 2.6. Zalo Community (`Group Zalo KOCity`) — Nền Tảng Kéo KOC & Giữ Chân #1
- **Quy mô cộng đồng:** **`329` thành viên KOC active** (lớn gấp **8 lần** Facebook và **25 lần** Threads).
- **Hiệu quả điều hướng:** Kéo **`130` phiên truy cập GA4** về `kocity.io.vn` (**`39,5%`** thành viên chủ động truy cập website).
- **Giá trị vận hành cốt lõi:** Là điểm chạm trực tiếp giúp Admin thông báo chiến dịch mới, hỗ trợ gắn giỏ hàng Affiliate và đôn đốc trả bài SLA 5–7 ngày — nâng tỷ lệ hoàn thành video của KOC Cỏ Mềm lên **`83,3%`** (Đợt 1) và **`80,6%`** (Đợt 2).

---

## 3. Mô Hình Phễu Tăng Trưởng Đa Kênh & Kết Luận Chiến Lược

```mermaid
flowchart LR
    T["🔥 THREADS<br/>17.445 views (93,7% MXH)<br/>Dẫn Lead 0đ diện rộng"] --> W["🌐 WEBSITE & GA4<br/>kocity.io.vn<br/>17.560 views • 541 KOC ĐK<br/>464 đơn trên 9 Brand"]
    F["📣 FACEBOOK<br/>789 views • ER 4,82%<br/>68 phiên về Web"] --> W
    Z["💬 ZALO COMMUNITY<br/>329 KOC Active<br/>130 phiên về Web (39,5%)"] <--> W
    W --> TK["🎬 TIKTOK KOC NETWORK<br/>88 Video Cỏ Mềm<br/>201.815 views • 2.846 tương tác<br/>Tỷ lệ trả bài > 80%"]
```

### Kết luận trọng tâm:
1. **Threads là kênh Dẫn Lead (Top-of-Funnel) hiệu quả nhất:** Chiếm `93,68%` tổng views MXH (`17.445` views), tiếp cận `8.442` người dùng tự nhiên với chi phí 0đ.
2. **Zalo Community là kênh Chuyển đổi & Giữ chân KOC (Bottom-of-Funnel) hiệu quả nhất:** Quy tụ `329` KOC thật, là nguồn traffic #2 về website (`130` phiên) và trực tiếp bảo chứng tỷ lệ KOC hoàn thành video **>80%** (`83,3%` Đợt 1, `80,6%` Đợt 2).
3. **Website `kocity.io.vn` + Admin BI + n8n là trung tâm tự động hóa:** Tiếp nhận `464` đơn trên `9` Brand, đồng bộ dữ liệu live từ Google Sheets và hiển thị trực quan bằng các biểu đồ chuẩn Looker Studio ngay trên [`AdminBIAnalyticsTab.tsx`](../../src/components/AdminBIAnalyticsTab.tsx).
