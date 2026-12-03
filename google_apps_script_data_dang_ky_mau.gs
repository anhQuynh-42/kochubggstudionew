/**
 * ==============================================================================
 * GOOGLE APPS SCRIPT — SHEET "DATA ĐĂNG KÝ MẪU" (KOCity)
 * 1. `dongBoTatCaTabBrandTuSheetTong()` -> Đồng bộ lại TOÀN BỘ các tab Brand
 *    (Tranyoo, Cỏ Mềm, Goojodoq, Bielenda, Lysmilego, Visecret, Ví.Plus,
 *    Hương Mcare, Happy Skin...) TỪ CHUẨN "Sheet tổng" — đảm bảo 100% đúng cột,
 *    đủ Số điện thoại, Email, Link TikTok, Sản phẩm, Đơn hàng & GMV!
 * 2. `doPost(e)` -> Khi KOC đăng ký trên kocity.io.vn, tự động ghi đúng 9 cột
 *    vào CẢ "Sheet tổng" VÀ tab Brand tương ứng!
 *
 * THỨ TỰ 9 CỘT CHUẨN:
 * A: Dấu thời gian | B: Brand đăng ký | C: Sản phẩm đăng ký | D: Tên KOC |
 * E: ID name Tiktok của bạn ? | F: Link kênh TikTok | G: Số điện thoại |
 * H: Email của KOC | I: Đơn hàng và GMV
 *
 * HƯỚNG DẪN CHẠY (20 GIÂY):
 * 1. Dán toàn bộ code này vào Mã.gs trên Apps Script -> Lưu (Ctrl + S)
 * 2. Chọn hàm `dongBoTatCaTabBrandTuSheetTong` -> bấm `▶ Chạy` 1 lần
 *    => Mọi tab Brand sẽ khớp 100% dữ liệu & đúng tên cột y hệt `Sheet tổng`!
 * 3. Bấm Triển khai -> Quản lý các bản triển khai -> ✏️ -> Phiên bản mới -> Triển khai
 * ==============================================================================
 */

var TARGET_HEADERS = [
  'Dấu thời gian',
  'Brand đăng ký',
  'Sản phẩm đăng ký',
  'Tên KOC',
  'ID name Tiktok của bạn ?',
  'Link kênh TikTok',
  'Số điện thoại',
  'Email của KOC',
  'Đơn hàng và GMV'
];

function normalizeText_(s) {
  return String(s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9.\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function brandMatchesTab_(brandText, tabName) {
  var b = normalizeText_(brandText);
  var t = normalizeText_(tabName);
  if (!b || !t) return false;
  if (b.indexOf(t) !== -1) return true;

  // Hỗ trợ tên tab viết gọn hoặc không dấu cách (vd: "CoMem", "ViPlus", "HappySkin", "Mcare")
  var bCompact = b.replace(/[\s.]+/g, '');
  var tCompact = t.replace(/[\s.]+/g, '');
  if (tCompact.length >= 3 && bCompact.indexOf(tCompact) !== -1) return true;

  // Bắt theo từ khóa thương hiệu chính trong tên tab
  var aliases = [
    ['co mem', 'comem'],
    ['goojodoq'],
    ['visecret'],
    ['bielenda', 'toptotoes'],
    ['tranyoo'],
    ['lysmilego', 'redubeauty'],
    ['vi.plus', 'vi plus', 'viplus'],
    ['mcare', 'huong mcare'],
    ['happy skin', 'happyskin']
  ];
  for (var i = 0; i < aliases.length; i++) {
    var group = aliases[i];
    var tabInGroup = group.some(function (kw) {
      return t.indexOf(kw) !== -1 || tCompact.indexOf(kw.replace(/[\s.]+/g, '')) !== -1;
    });
    if (tabInGroup) {
      return group.some(function (kw) {
        return b.indexOf(kw) !== -1 || bCompact.indexOf(kw.replace(/[\s.]+/g, '')) !== -1;
      });
    }
  }
  return false;
}

function formatPhoneCell_(val) {
  var s = String(val || '').trim();
  if (!s) return '';
  return /^0\d+$/.test(s) ? ("'" + s) : s;
}

/**
 * CHẠY HÀM NÀY 1 LẦN ĐỂ ĐỒNG BỘ LẠI TOÀN BỘ CÁC TAB BRAND TỪ "Sheet tổng"
 * (Đảm bảo dữ liệu từng cột khớp 100% với tên cột & đủ SĐT giống hệt Sheet tổng)
 */
function dongBoTatCaTabBrandTuSheetTong() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var masterSheet = ss.getSheetByName('Sheet tổng') || ss.getSheets()[0];
  var masterData = masterSheet.getDataRange().getValues();
  if (masterData.length < 2) return;

  // Đọc vị trí 9 cột chuẩn từ dòng 1 của Sheet tổng
  var mHeaders = masterData[0].map(function (h) {
    return String(h || '').trim().toLowerCase();
  });

  function findIdx(headers, keywords, fallback) {
    for (var i = 0; i < headers.length; i++) {
      for (var k = 0; k < keywords.length; k++) {
        if (headers[i].indexOf(keywords[k]) !== -1) return i;
      }
    }
    return fallback;
  }

  var iTime    = findIdx(mHeaders, ['dấu thời gian', 'timestamp', 'thời gian'], 0);
  var iBrand   = findIdx(mHeaders, ['brand'], 1);
  var iProduct = findIdx(mHeaders, ['sản phẩm', 'san pham'], 2);
  var iName    = findIdx(mHeaders, ['tên koc', 'ten koc', 'họ tên'], 3);
  var iTiktok  = findIdx(mHeaders, ['id name', 'tiktok của bạn'], 4);
  var iLink    = findIdx(mHeaders, ['link kênh', 'link kenh'], 5);
  var iPhone   = findIdx(mHeaders, ['số điện thoại', 'điện thoại', 'phone', 'sđt'], 6);
  var iEmail   = findIdx(mHeaders, ['email'], 7);
  var iGmv     = findIdx(mHeaders, ['đơn hàng', 'gmv', 'gvm'], 8);

  // Chuẩn hóa danh sách dòng sạch từ Sheet tổng
  var cleanMasterRows = [];
  for (var r = 1; r < masterData.length; r++) {
    var row = masterData[r];
    if (!row[iTime] && !row[iBrand] && !row[iTiktok] && !row[iEmail]) continue;
    cleanMasterRows.push([
      row[iTime]    !== undefined ? row[iTime]    : '',
      row[iBrand]   !== undefined ? row[iBrand]   : '',
      row[iProduct] !== undefined ? row[iProduct] : '',
      row[iName]    !== undefined ? row[iName]    : '',
      row[iTiktok]  !== undefined ? row[iTiktok]  : '',
      row[iLink]    !== undefined ? row[iLink]    : '',
      formatPhoneCell_(row[iPhone]),
      row[iEmail]   !== undefined ? row[iEmail]   : '',
      row[iGmv]     !== undefined ? row[iGmv]     : ''
    ]);
  }

  var allSheets = ss.getSheets();
  for (var s = 0; s < allSheets.length; s++) {
    var sheet = allSheets[s];
    if (sheet.getSheetId() === masterSheet.getSheetId()) continue;

    var tabName = sheet.getName();
    var matched = cleanMasterRows.filter(function (row) {
      return brandMatchesTab_(row[1], tabName);
    });

    if (matched.length === 0) {
      Logger.log('Bỏ qua tab (không khớp Brand nào trong Sheet tổng): ' + tabName);
      continue;
    }

    // Xóa sạch 9 cột A:I cũ bị lệch (giữ nguyên các cột ghi chú từ cột J trở đi nếu có)
    var maxRows = Math.max(sheet.getLastRow(), matched.length + 1);
    sheet.getRange(1, 1, maxRows, TARGET_HEADERS.length).clearContent();

    var out = [TARGET_HEADERS].concat(matched);
    sheet.getRange(1, 1, out.length, TARGET_HEADERS.length).setValues(out);
    Logger.log('✅ Đã đồng bộ tab "' + tabName + '": ' + matched.length + ' dòng chuẩn 9 cột từ Sheet tổng');
  }

  SpreadsheetApp.flush();
}

/**
 * NHẬN ĐƠN ĐĂNG KÝ MỚI TỪ WEBSITE KOCITY.IO.VN
 * -> Tự động ghi chuẩn 9 cột vào CẢ "Sheet tổng" VÀ tab Brand tương ứng!
 */
function doPost(e) {
  try {
    var raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    var data = JSON.parse(raw);

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var masterSheet = ss.getSheetByName('Sheet tổng') || ss.getSheets()[0];

    var timestamp = Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'dd/MM/yyyy hh:mm a');
    var brand = data.campaignName || data.brandName || '';
    var product = data.contentConcept || data.registeredSample || data.sampleProduct || data.selectedSampleName || '';
    var kocName = data.kocName || '';
    var tiktokHandle = data.tiktokHandle || '';
    var channelLink = data.channelLink || (tiktokHandle ? 'https://www.tiktok.com/' + String(tiktokHandle).replace(/^@?/, '@') : '');
    var phone = formatPhoneCell_(data.phone);
    var email = data.email || data.kocEmail || data.address || '';
    var ordersAndGmv = data.ordersAndGmv || (
      (data.monthlyOrders || data.monthlyAvgGmv)
        ? ('— Đơn bán/tháng: ' + (data.monthlyOrders || '') + ' • GMV TB/tháng: ' + (data.monthlyAvgGmv || ''))
        : ''
    );

    var newRow = [
      timestamp,
      brand,
      product,
      kocName,
      tiktokHandle,
      channelLink,
      phone,
      email,
      ordersAndGmv
    ];

    // 1. Ghi vào Sheet tổng
    masterSheet.appendRow(newRow);

    // 2. Tự động ghi thêm vào tab Brand tương ứng (nếu tồn tại)
    var allSheets = ss.getSheets();
    for (var s = 0; s < allSheets.length; s++) {
      var sh = allSheets[s];
      if (sh.getSheetId() === masterSheet.getSheetId()) continue;
      if (brandMatchesTab_(brand, sh.getName())) {
        sh.appendRow(newRow);
        break;
      }
    }

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, message: 'Đã ghi đơn KOC chuẩn 9 cột vào Sheet tổng & tab Brand!' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
