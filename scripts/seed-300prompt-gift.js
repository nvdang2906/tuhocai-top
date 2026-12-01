const mysql = require('mysql2/promise');
const { randomUUID } = require('crypto');

async function main() {
  const pool = mysql.createPool('mysql://postgress_user:Nvdang%401@103.127.195.56:3306/tuhocai_top');

  try {
    console.log('Connecting to database...');
    
    // 1. Check existing product
    const [existing] = await pool.query(
      'SELECT id, pid, slug FROM products WHERE pid = ? OR slug = ? LIMIT 1',
      ['GIFT-300PROMPT-AI', '300-prompt-ai-cam-tay-chi-viec-da-nganh-nghe']
    );

    const productId = existing.length > 0 ? existing[0].id : randomUUID();
    const pid = 'GIFT-300PROMPT-AI';
    const name = 'Bách Khoa Toàn Thư 300 Prompt AI Cầm Tay Chỉ Việc — Đa Ngành Nghề';
    const slug = '300-prompt-ai-cam-tay-chi-viec-da-nganh-nghe';
    const description = 'Trọn bộ 300 câu lệnh mẫu phân bổ theo 10 lĩnh vực kinh doanh thực chiến: Doanh nghiệp, Marketing, Bán hàng, Spa, Bất động sản, Sức khỏe, Tài chính & Dân văn phòng.';
    const content = `### BÁCH KHOA TOÀN THƯ 300 PROMPT AI CẦM TAY CHỈ VIỆC — ĐA NGÀNH NGHỀ
**Hợp Nhất Bộ Khung Ra Lệnh Chuẩn & 300 Kịch Bản Copy-Paste Thực Chiến**

- **Tác giả & Đơn vị phát triển:** tuhocai.top — Nguyễn Đăng AI
- **Phương châm:** "Chọn đúng tình huống → Copy prompt → Thay thông tin trong [DẤU NGOẶC] → Dùng ngay"
- **Định dạng tài liệu:** Trọn bộ Microsoft Word (.docx) và PDF phân mục rõ ràng (.pdf)
- **Giá trị gốc:** 499.000 đ — **Đặc quyền tặng 0đ / Tặng kèm đơn hàng**

---

### CÔNG THỨC RA LỆNH VÀNG CHO AI:
\`BỐI CẢNH → VAI TRÒ → NHIỆM VỤ → ĐỐI TƯỢNG → YÊU CẦU → ĐẦU RA\`

---

### MỤC LỤC CHI TIẾT 10 MODULE & 300 PROMPTS:

#### 1. Quản Trị & Phát Triển Doanh Nghiệp (Prompt 01 - 25)
- Phân tích chân dung khách hàng 10 chiều sâu sắc.
- Tìm điểm khác biệt độc nhất của thương hiệu (USP).
- Thiết lập mục tiêu kinh doanh, OKRs, KPIs và tối ưu chi phí vận hành.

#### 2. Marketing & Xây Kênh Đa Nền Tảng (Prompt 26 - 50)
- Lập kế hoạch nội dung 30 ngày cho Fanpage, Group và trang cá nhân.
- Tạo ma trận 30 ý tưởng content viral giữ chân người xem.
- Thiết kế thể lệ Mini Game và kịch bản tăng tương tác tự nhiên.

#### 3. Hình Ảnh, Thiết Kế & Video AI (Prompt 51 - 75)
- Prompt Midjourney & FLUX tạo ảnh chân dung chuyên nghiệp, ảnh sản phẩm thương mại.
- Kịch bản video phân cảnh 3 giây đầu cho TikTok, Reels và YouTube Shorts.

#### 4. Ngành Spa, Thẩm Mỹ & Chăm Sóc Sắc Đẹp (Prompt 76 - 100)
- Kịch bản tư vấn dịch vụ làm đẹp, xử lý băn khoăn về giá và hiệu quả.
- Kế hoạch content giáo dục kiến thức chăm sóc da kéo khách đến cơ sở.

#### 5. Kinh Doanh Online & Thương Mại Điện Tử (Prompt 101 - 125)
- Tối ưu tiêu đề, mô tả sản phẩm chuẩn SEO Shopee, TikTok Shop.
- Kịch bản Livestream bán hàng từng phân đoạn & kịch bản bùng nổ ưu đãi.

#### 6. Bất Động Sản & Môi Giới Chuyên Nghiệp (Prompt 126 - 150)
- Hồ sơ khách hàng mua nhà, đất nền, căn hộ cao cấp.
- Kịch bản tư vấn chốt deal qua điện thoại, xử lý ngập ngừng về pháp lý và lãi suất.

#### 7. Sức Khỏe & Dược Phẩm (Prompt 151 - 175)
- Kế hoạch 30 ngày nội dung giáo dục sức khỏe chuẩn y khoa.
- Xây dựng uy tín chuyên gia và giải đáp thắc mắc thường gặp của bệnh nhân.

#### 8. Bảo Hiểm & Tư Vấn Tài Chính Cá Nhân (Prompt 176 - 200)
- Kịch bản khơi gợi nhu cầu bảo hiểm nhân thọ và kế hoạch hưu trí an nhàn.
- Xử lý các câu từ chối kinh điển: "để anh suy nghĩ thêm", "chưa có tiền".

#### 9. Dân Văn Phòng, Nhân Sự & Freelancer (Prompt 201 - 250)
- Viết email đối tác trang trọng, thư mời hợp tác, biên bản cuộc họp.
- Viết bản mô tả công việc (JD), câu hỏi phỏng vấn theo năng lực và bảng biểu Excel.

#### 10. Bán Hàng, CSKH & Tự Động Hóa (Prompt 251 - 300)
- Kịch bản kịch bản Chatbot tự động trả lời tin nhắn Fanpage/Zalo.
- Xử lý khiếu nại khách hàng giận dữ và quy trình chăm sóc khách hàng cũ quay lại.

---

### PHẦN THƯỞNG KÈM THEO:
- **Checklist 7 ngày ứng dụng AI vào công việc thực tế**
- **Công thức biến 1 prompt thành nhiều kết quả khác nhau**
- **Tư duy dùng AI vào nghiên cứu và quản trị quy trình thay vì chỉ viết bài lẻ**`;

    const price = 0;
    const original_price = 499000;
    const thumbnail = '/images/products/300-prompt-ai-da-nganh.svg';
    const preview_url = '/downloads/300-prompt-ai-cam-tay-chi-viec-da-nganh-nghe.pdf';
    const download_url = '/downloads/300-prompt-ai-cam-tay-chi-viec-da-nganh-nghe.docx';
    const category = 'prompt';
    const is_active = 1;
    const sales_count = 245;

    if (existing.length > 0) {
      console.log('Updating existing 300 Prompt product...');
      await pool.execute(
        `UPDATE products SET 
          name = ?, slug = ?, description = ?, content = ?, price = ?, original_price = ?,
          thumbnail = ?, preview_url = ?, download_url = ?, category = ?, is_active = ?, sales_count = ?
         WHERE id = ?`,
        [name, slug, description, content, price, original_price, thumbnail, preview_url, download_url, category, is_active, sales_count, productId]
      );
    } else {
      console.log('Inserting new 300 Prompt product...');
      await pool.execute(
        `INSERT INTO products (id, pid, name, slug, description, content, price, original_price, thumbnail, preview_url, download_url, category, is_active, sales_count)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [productId, pid, name, slug, description, content, price, original_price, thumbnail, preview_url, download_url, category, is_active, sales_count]
      );
    }

    console.log(`Product saved successfully: [${pid}] ${name}`);

    // Update settings for Office and Creator branches to link to this new goldmine
    const settingsUpdates = [
      { skey: 'free_gift_office_title', svalue: '30 Prompt AI Văn Phòng & Quản Trị Kinh Doanh Thực Chiến (0đ)' },
      { skey: 'free_gift_office_desc', svalue: 'Trích từ bộ 300 Prompt: tự động soạn thảo email, xử lý bảng biểu Excel và lập kế hoạch kinh doanh trong 5 phút.' },
      { skey: 'free_gift_office_url', svalue: '/downloads/300-prompt-ai-cam-tay-chi-viec-da-nganh-nghe.docx' },
      { skey: 'free_gift_creator_title', svalue: '30 Prompt Sáng Tạo Video, Hình Ảnh & Livestream Bán Hàng (0đ)' },
      { skey: 'free_gift_creator_desc', svalue: 'Trích từ bộ 300 Prompt: kho prompt tạo ảnh thương mại, kịch bản video ngắn giữ chân 3s đầu và kịch bản Livestream bán hàng.' },
      { skey: 'free_gift_creator_url', svalue: '/downloads/300-prompt-ai-cam-tay-chi-viec-da-nganh-nghe.docx' }
    ];

    for (const item of settingsUpdates) {
      await pool.execute(
        `INSERT INTO site_settings (skey, svalue, updated_at) 
         VALUES (?, ?, NOW()) 
         ON DUPLICATE KEY UPDATE svalue = VALUES(svalue), updated_at = NOW()`,
        [item.skey, item.svalue]
      );
      console.log(`Updated setting: ${item.skey}`);
    }

    console.log('All 300 Prompt settings and database records updated!');
  } catch (err) {
    console.error('Error seeding 300 prompt product:', err);
  } finally {
    await pool.end();
  }
}

main();
