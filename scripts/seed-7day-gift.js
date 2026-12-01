const mysql = require('mysql2/promise');
const { randomUUID } = require('crypto');

async function main() {
  const pool = mysql.createPool('mysql://postgress_user:Nvdang%401@103.127.195.56:3306/tuhocai_top');

  try {
    console.log('Connecting to database...');
    
    // 1. Check existing product
    const [existing] = await pool.query(
      'SELECT id, pid, slug FROM products WHERE pid = ? OR slug = ? LIMIT 1',
      ['GIFT-7NGAY-AI', '7-ngay-lam-quen-ai-cho-nguoi-moi-bat-dau']
    );

    const productId = existing.length > 0 ? existing[0].id : randomUUID();
    const pid = 'GIFT-7NGAY-AI';
    const name = 'Giáo Trình 7 Ngày Làm Quen AI Cho Người Mới Bắt Đầu';
    const slug = '7-ngay-lam-quen-ai-cho-nguoi-moi-bat-dau';
    const description = 'Lộ trình huấn luyện 7 ngày làm quen Trí tuệ Nhân tạo thực chiến từ tuhocai.top: kết hợp lý thuyết nền tảng chuẩn mực và 100% bài tập thực hành cầm tay chỉ việc.';
    const content = `### GIÁO TRÌNH TOÀN DIỆN THỰC CHIẾN — TUHOCAI.TOP
## 7 NGÀY LÀM QUEN AI CHO NGƯỜI MỚI BẮT ĐẦU
**Hợp Nhất Lý Thuyết Nền Tảng Chuẩn Xác & 100% Bài Tập Thực Hành Cầm Tay Chỉ Việc**

- **Đơn vị phát triển:** tuhocai.top
- **Đối tượng:** Người mới bắt đầu, học sinh, sinh viên, nhân viên văn phòng, người làm kinh doanh
- **Phương châm:** "Học tới đâu, làm chủ công cụ tới đó"
- **Định dạng tài liệu:** Trọn bộ Microsoft Word (.docx) và PDF chất lượng cao (.pdf)

---

### BẢNG TỔNG QUAN LỘ TRÌNH 7 NGÀY HỌC TẬP

| Ngày | Chủ đề trọng tâm | Trọng tâm lý thuyết & Thực hành thực chiến | Nền tảng / Công cụ |
|---|---|---|---|
| **Ngày 1** | Khám phá AI là gì? | Hiểu bản chất toán học/mẫu lặp; Thí nghiệm nhận diện nét vẽ 20s | Quick, Draw! (Google) |
| **Ngày 2** | Machine Learning & Deep Learning | Búp bê Nga phân tầng; Bắt bài Spam filter (ML) & FaceID (DL) | Gmail & Google Photos |
| **Ngày 3** | Làm quen với ChatGPT | Cơ chế mô hình ngôn ngữ lớn (LLM); 3 kịch bản copy-paste thực chiến | ChatGPT (OpenAI) |
| **Ngày 4** | Kỹ thuật viết Prompt cơ bản | Nguyên tắc GIGO; Thử nghiệm A/B Testing email xin nghỉ ốm | ChatGPT / Claude |
| **Ngày 5** | Hệ sinh thái AI ứng dụng | Toàn cảnh công cụ văn phòng; Tự động tạo 5 slide thuyết trình | Canva AI & Copilot |
| **Ngày 6** | Nghệ thuật hỏi AI chuyên sâu | Bộ khung 5 thành phần (Role - Context - Task - Constraint - Format) | ChatGPT / Copilot |
| **Ngày 7** | Bẫy ảo giác & Bản cam kết | Bẫy vua thứ 14 nhà Nguyễn; 4 nguyên tắc đạo đức & Cam kết 30 ngày | tuhocai.top Framework |

---

### NỘI DUNG CHI TIẾT TỪNG NGÀY TRONG TÀI LIỆU

#### NGÀY 1: KHÁM PHÁ BẢN CHẤT TRÍ TUỆ NHÂN TẠO (AI)
- **Lý thuyết cốt lõi:** AI không phải phép thuật. AI là nhận diện mẫu dữ liệu từ quá khứ (Pattern Recognition) thông qua các ma trận xác suất. Phân biệt Narrow AI (hiện tại) và AGI (tương lai).
- **Thực hành:** Trải nghiệm mạng nơ-ron nhận diện nét vẽ 20 giây trên Quick, Draw! của Google và khám phá cách AI "suy nghĩ".

#### NGÀY 2: MACHINE LEARNING & DEEP LEARNING — CÁC DẠNG AI PHỔ BIẾN
- **Mô hình Búp bê Nga:** AI ⊃ Machine Learning ⊃ Deep Learning.
- **Thực hành:** Bóc tách bộ lọc thư rác (Spam Filter) trên Gmail và tính năng tìm kiếm ảnh thông minh theo khuôn mặt/đồ vật trên Google Photos.

#### NGÀY 3: LÀM QUEN VỚI CHATGPT & MÔ HÌNH NGÔN NGỮ LỚN (LLM)
- **Cơ chế hoạt động:** Dự đoán từ tiếp theo có xác suất cao nhất. Token là gì?
- **Thực hành 3 kịch bản:** Kịch bản 1: Gia sư giải thích khái niệm phức tạp cho học sinh lớp 5; Kịch bản 2: Trợ lý tóm tắt văn bản; Kịch bản 3: Sáng tạo nội dung bài đăng mạng xã hội.

#### NGÀY 4: NGHỆ THUẬT GIAO TIẾP VỚI AI — KỸ THUẬT VIẾT PROMPT CƠ BẢN
- **Nguyên lý vàng GIGO:** Garbage In, Garbage Out (Đầu vào rác, kết quả rác).
- **A/B Testing:** So sánh thực nghiệm giữa Prompt sơ sài và Prompt có bối cảnh cụ thể khi viết email công việc.

#### NGÀY 5: BỨC TRANH TOÀN CẢNH — HỆ SINH THÁI CÁC CÔNG CỤ AI ỨNG DỤNG
- **Toàn cảnh công cụ:** AI tạo văn bản (ChatGPT, Claude), tạo ảnh (FLUX, Midjourney), tạo slide và thiết kế (Canva AI, Gamma), tìm kiếm tri thức (Perplexity).
- **Thực hành:** Tự động tạo bài thuyết trình 5 slide chỉ với 1 câu lệnh trên Canva Magic Presentation.

#### NGÀY 6: KỸ NĂNG ĐẶT CÂU HỎI CHUYÊN SÂU (PROMPT ENGINEERING CHUYÊN NGHIỆP)
- **Bộ khung 5 thành phần chuẩn quốc tế:**
  1. **Role (Vai trò):** AI đóng vai ai?
  2. **Context (Bối cảnh):** Hoàn cảnh thực tế của bạn.
  3. **Task (Nhiệm vụ):** Mục tiêu chính xác cần thực hiện.
  4. **Constraints (Ràng buộc):** Độ dài, phong cách, điều cấm kỵ.
  5. **Format (Định dạng đầu ra):** Bảng, bullet points, JSON, mã nguồn.
- **Prompt thực hành:** Mẫu lập kế hoạch học tập 14 ngày chuẩn sư phạm.

#### NGÀY 7: BẪY ẢO GIÁC AI (HALLUCINATION) & BẢN CAM KẾT ỨNG DỤNG
- **Bài test bẫy ảo giác:** Nhận diện khi AI bịa chuyện về lịch sử / số liệu.
- **4 nguyên tắc an toàn số:** Bảo mật dữ liệu cá nhân, kiểm chứng đa nguồn, liêm chính học thuật, giữ vững tư duy phản biện.
- **Phiếu tự đánh giá 5 sao & Bản cam kết 30 ngày hành động.**

---

### CÁCH TẢI VỀ & SỬ DỤNG
Tài liệu được lưu trữ trực tiếp trên hệ thống tuhocai.top với cả 2 định dạng:
1. **File Word (.docx):** Dễ dàng chỉnh sửa, ghi chú và copy các câu lệnh Prompt mẫu.
2. **File PDF (.pdf):** Đọc tiện lợi trên điện thoại, máy tính bảng hoặc in ấn tài liệu học tập.`;

    const price = 0;
    const original_price = 199000;
    const thumbnail = '/images/products/7-ngay-lam-quen-ai.svg';
    const preview_url = '/downloads/7-ngay-lam-quen-ai-cho-nguoi-moi-bat-dau.pdf';
    const download_url = '/downloads/7-ngay-lam-quen-ai-cho-nguoi-moi-bat-dau.docx';
    const category = 'skill';
    const is_active = 1;
    const sales_count = 188;

    if (existing.length > 0) {
      console.log('Updating existing product...');
      await pool.execute(
        `UPDATE products SET 
          name = ?, slug = ?, description = ?, content = ?, price = ?, original_price = ?,
          thumbnail = ?, preview_url = ?, download_url = ?, category = ?, is_active = ?, sales_count = ?
         WHERE id = ?`,
        [name, slug, description, content, price, original_price, thumbnail, preview_url, download_url, category, is_active, sales_count, productId]
      );
    } else {
      console.log('Inserting new free product...');
      await pool.execute(
        `INSERT INTO products (id, pid, name, slug, description, content, price, original_price, thumbnail, preview_url, download_url, category, is_active, sales_count)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [productId, pid, name, slug, description, content, price, original_price, thumbnail, preview_url, download_url, category, is_active, sales_count]
      );
    }

    console.log(`Product saved successfully: [${pid}] ${name} (ID: ${productId})`);

    // 2. Update site_settings
    const settingsUpdates = [
      { skey: 'free_resource_download_url', svalue: '/downloads/7-ngay-lam-quen-ai-cho-nguoi-moi-bat-dau.docx' },
      { skey: 'free_gift_beginner_url', svalue: '/downloads/7-ngay-lam-quen-ai-cho-nguoi-moi-bat-dau.docx' },
      { skey: 'free_resource_title', svalue: 'Giáo Trình 7 Ngày Làm Quen AI Cho Người Mới Bắt Đầu (0đ)' },
      { skey: 'free_gift_beginner_title', svalue: 'Giáo Trình 7 Ngày Làm Quen AI Cho Người Mới Bắt Đầu (0đ)' },
      { skey: 'free_gift_beginner_desc', svalue: 'Hợp nhất lý thuyết nền tảng chuẩn mực và 100% bài tập thực hành cầm tay chỉ việc, copy-paste dùng ngay.' }
    ];

    for (const item of settingsUpdates) {
      await pool.execute(
        `INSERT INTO site_settings (skey, svalue, updated_at) 
         VALUES (?, ?, NOW()) 
         ON DUPLICATE KEY UPDATE svalue = VALUES(svalue), updated_at = NOW()`,
        [item.skey, item.svalue]
      );
      console.log(`Updated setting: ${item.skey} => ${item.svalue}`);
    }

    console.log('All settings and products updated successfully!');
  } catch (error) {
    console.error('Error in database script:', error);
  } finally {
    await pool.end();
  }
}

main();
