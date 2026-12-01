const http = require('http');

const BASE_URL = 'http://localhost:8899';

function makeRequest(method, path, body = null) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, BASE_URL);
    const options = {
      method,
      hostname: url.hostname,
      port: url.port,
      path: url.pathname + url.search,
      headers: {
        'Content-Type': 'application/json',
      },
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => {
        resolve({
          status: res.statusCode,
          headers: res.headers,
          body: data,
        });
      });
    });

    req.on('error', reject);
    if (body) {
      req.write(typeof body === 'string' ? body : JSON.stringify(body));
    }
    req.end();
  });
}

async function runTests() {
  console.log('====================================================');
  console.log('🧪 BẮT ĐẦU CHẠY KIỂM ĐỊNH QA TÍNH NĂNG QUÀ TẶNG (tuhocai.top)');
  console.log('Môi trường: http://localhost:8899');
  console.log('====================================================\n');

  let passed = 0;
  let failed = 0;

  async function test(name, fn) {
    try {
      await fn();
      console.log(`✅ [PASS] ${name}`);
      passed++;
    } catch (err) {
      console.error(`❌ [FAIL] ${name}:`, err.message);
      failed++;
    }
  }

  // TEST 1: Direct DOCX download
  await test('1. Tải trực tiếp file Word (.docx) tại /downloads', async () => {
    const res = await makeRequest('GET', '/downloads/7-ngay-lam-quen-ai-cho-nguoi-moi-bat-dau.docx');
    if (res.status !== 200) throw new Error(`HTTP status ${res.status}`);
    const len = parseInt(res.headers['content-length'] || '0');
    if (len < 40000) throw new Error(`File quá nhỏ: ${len} bytes`);
  });

  // TEST 2: Direct PDF download
  await test('2. Tải trực tiếp file PDF (.pdf) tại /downloads', async () => {
    const res = await makeRequest('GET', '/downloads/7-ngay-lam-quen-ai-cho-nguoi-moi-bat-dau.pdf');
    if (res.status !== 200) throw new Error(`HTTP status ${res.status}`);
    const len = parseInt(res.headers['content-length'] || '0');
    if (len < 500000) throw new Error(`File quá nhỏ: ${len} bytes`);
  });

  // TEST 3: Cover SVG Image
  await test('3. Ảnh bìa SVG /images/products/7-ngay-lam-quen-ai.svg', async () => {
    const res = await makeRequest('GET', '/images/products/7-ngay-lam-quen-ai.svg');
    if (res.status !== 200) throw new Error(`HTTP status ${res.status}`);
    if (!res.body.includes('<svg')) throw new Error('Không phải định dạng SVG');
  });

  // TEST 4: API products contains GIFT-7NGAY-AI
  await test('4. API /api/products trả về sản phẩm quà tặng 0đ GIFT-7NGAY-AI', async () => {
    const res = await makeRequest('GET', '/api/products');
    if (res.status !== 200) throw new Error(`HTTP status ${res.status}`);
    const json = JSON.parse(res.body);
    const prod = json.products.find((p) => p.pid === 'GIFT-7NGAY-AI');
    if (!prod) throw new Error('Không tìm thấy PID GIFT-7NGAY-AI');
    if (prod.price !== 0) throw new Error(`Giá phải bằng 0, nhận được: ${prod.price}`);
    if (!prod.download_url.includes('7-ngay-lam-quen-ai')) throw new Error(`download_url sai: ${prod.download_url}`);
  });

  // TEST 5: API leads capture with GIFT-7NGAY-AI
  await test('5. API /api/leads tiếp nhận lead quà tặng và trả đúng download_url', async () => {
    const res = await makeRequest('POST', '/api/leads', {
      name: 'Tester QA Thùy Linh',
      email: 'qa.thuylinh@tuhocai.top',
      resource_id: 'GIFT-7NGAY-AI',
      resource_name: 'Giáo Trình 7 Ngày Làm Quen AI Cho Người Mới Bắt Đầu',
    });
    if (res.status !== 200) throw new Error(`HTTP status ${res.status}`);
    const json = JSON.parse(res.body);
    if (!json.success) throw new Error('Response success = false');
    if (!json.download_url.includes('7-ngay-lam-quen-ai')) throw new Error(`download_url không đúng: ${json.download_url}`);
  });

  // TEST 6: API leads capture with FREE-BEGINNER branch
  await test('6. API /api/leads cho nhánh Người Mới (FREE-BEGINNER) trả đúng link tài liệu 7 ngày', async () => {
    const res = await makeRequest('POST', '/api/leads', {
      name: 'Học viên mới',
      email: 'newbie@tuhocai.top',
      resource_id: 'FREE-BEGINNER',
      resource_name: 'Lộ trình 7 ngày làm quen AI cho người mới (0đ)',
    });
    if (res.status !== 200) throw new Error(`HTTP status ${res.status}`);
    const json = JSON.parse(res.body);
    if (!json.download_url.includes('7-ngay-lam-quen-ai')) throw new Error(`download_url nhánh người mới không trỏ về tài liệu: ${json.download_url}`);
  });

  // TEST 7: API public settings
  await test('7. API /api/settings/public trả về tiêu đề và link quà tặng chính xác', async () => {
    const res = await makeRequest('GET', '/api/settings/public');
    if (res.status !== 200) throw new Error(`HTTP status ${res.status}`);
    const json = JSON.parse(res.body);
    if (!json.free_resource_download_url?.includes('7-ngay-lam-quen-ai')) {
      throw new Error(`free_resource_download_url chưa cập nhật: ${json.free_resource_download_url}`);
    }
  });

  // TEST 8: Product Detail Page
  await test('8. Trang chi tiết sản phẩm /san-pham/7-ngay-lam-quen-ai-cho-nguoi-moi-bat-dau', async () => {
    const res = await makeRequest('GET', '/san-pham/7-ngay-lam-quen-ai-cho-nguoi-moi-bat-dau');
    if (res.status !== 200) throw new Error(`HTTP status ${res.status}`);
    if (!res.body.includes('Giáo Trình 7 Ngày Làm Quen AI')) {
      throw new Error('Nội dung trang không chứa tiêu đề giáo trình');
    }
  });

  // TEST 9: Products Catalog Page
  await test('9. Trang danh mục sản phẩm /san-pham', async () => {
    const res = await makeRequest('GET', '/san-pham');
    if (res.status !== 200) throw new Error(`HTTP status ${res.status}`);
  });

  // TEST 10: Homepage with Gift Lead Magnet Form
  await test('10. Trang chủ / có khối quà tặng #nhan-qua-0d', async () => {
    const res = await makeRequest('GET', '/');
    if (res.status !== 200) throw new Error(`HTTP status ${res.status}`);
    if (!res.body.includes('nhan-qua-0d')) {
      throw new Error('Trang chủ thiếu thẻ neo #nhan-qua-0d');
    }
  });

  console.log('\n====================================================');
  console.log(`📊 KẾT QUẢ KIỂM THỬ: ${passed}/${passed + failed} bài test ĐẠT (${Math.round((passed / (passed + failed)) * 100)}%)`);
  if (failed === 0) {
    console.log('🎉 100% QA TESTS PASSED! SẴN SÀNG TRÌNH ANH ĐĂNG NGHIỆM THU.');
  } else {
    console.log(`⚠️ Có ${failed} bài test chưa đạt, cần rà soát lại!`);
  }
  console.log('====================================================');
}

runTests();
