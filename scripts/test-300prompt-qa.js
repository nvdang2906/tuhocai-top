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
  console.log('🧪 BẮT ĐẦU KIỂM THỬ QA TÍNH NĂNG QUÀ TẶNG 300 PROMPT (tuhocai.top)');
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
  await test('1. Tải file Word 300 Prompt (.docx) tại /downloads', async () => {
    const res = await makeRequest('GET', '/downloads/300-prompt-ai-cam-tay-chi-viec-da-nganh-nghe.docx');
    if (res.status !== 200) throw new Error(`HTTP status ${res.status}`);
    const len = parseInt(res.headers['content-length'] || '0');
    if (len < 1000000) throw new Error(`File quá nhỏ: ${len} bytes`);
  });

  // TEST 2: Direct PDF download
  await test('2. Tải file PDF 300 Prompt (.pdf) tại /downloads', async () => {
    const res = await makeRequest('GET', '/downloads/300-prompt-ai-cam-tay-chi-viec-da-nganh-nghe.pdf');
    if (res.status !== 200) throw new Error(`HTTP status ${res.status}`);
    const len = parseInt(res.headers['content-length'] || '0');
    if (len < 500000) throw new Error(`File quá nhỏ: ${len} bytes`);
  });

  // TEST 3: Cover SVG Image
  await test('3. Ảnh bìa SVG /images/products/300-prompt-ai-da-nganh.svg', async () => {
    const res = await makeRequest('GET', '/images/products/300-prompt-ai-da-nganh.svg');
    if (res.status !== 200) throw new Error(`HTTP status ${res.status}`);
    if (!res.body.includes('<svg')) throw new Error('Không phải định dạng SVG');
  });

  // TEST 4: API products contains GIFT-300PROMPT-AI
  await test('4. API /api/products trả về GIFT-300PROMPT-AI giá 0đ', async () => {
    const res = await makeRequest('GET', '/api/products');
    if (res.status !== 200) throw new Error(`HTTP status ${res.status}`);
    const json = JSON.parse(res.body);
    const prod = json.products.find((p) => p.pid === 'GIFT-300PROMPT-AI');
    if (!prod) throw new Error('Không tìm thấy PID GIFT-300PROMPT-AI');
    if (prod.price !== 0) throw new Error(`Giá phải bằng 0, nhận được: ${prod.price}`);
    if (!prod.download_url.includes('300-prompt')) throw new Error(`download_url sai: ${prod.download_url}`);
  });

  // TEST 5: API leads capture with GIFT-300PROMPT-AI
  await test('5. API /api/leads tiếp nhận lead 300 Prompt và trả đúng link tải', async () => {
    const res = await makeRequest('POST', '/api/leads', {
      name: 'Khách hàng 300 Prompt',
      email: 'khach.prompt300@tuhocai.top',
      resource_id: 'GIFT-300PROMPT-AI',
      resource_name: 'Bách Khoa Toàn Thư 300 Prompt AI Cầm Tay Chỉ Việc — Đa Ngành Nghề',
    });
    if (res.status !== 200) throw new Error(`HTTP status ${res.status}`);
    const json = JSON.parse(res.body);
    if (!json.success) throw new Error('Response success = false');
    if (!json.download_url.includes('300-prompt')) throw new Error(`download_url không đúng: ${json.download_url}`);
  });

  // TEST 6: API leads capture for Office Branch
  await test('6. API /api/leads cho nhánh Văn Phòng (FREE-OFFICE) trả đúng link 300 Prompt', async () => {
    const res = await makeRequest('POST', '/api/leads', {
      name: 'Dân văn phòng',
      email: 'office@tuhocai.top',
      resource_id: 'FREE-OFFICE',
      resource_name: '30 Prompt AI Văn Phòng & Quản Trị Thực Chiến (0đ)',
    });
    if (res.status !== 200) throw new Error(`HTTP status ${res.status}`);
    const json = JSON.parse(res.body);
    if (!json.download_url.includes('300-prompt')) throw new Error(`download_url sai: ${json.download_url}`);
  });

  // TEST 7: API leads capture for Creator Branch
  await test('7. API /api/leads cho nhánh Creator (FREE-CREATOR) trả đúng link 300 Prompt', async () => {
    const res = await makeRequest('POST', '/api/leads', {
      name: 'Content Creator',
      email: 'creator@tuhocai.top',
      resource_id: 'FREE-CREATOR',
      resource_name: '30 Prompt Sáng Tạo Video, Hình Ảnh & Kịch Bản Bán Hàng (0đ)',
    });
    if (res.status !== 200) throw new Error(`HTTP status ${res.status}`);
    const json = JSON.parse(res.body);
    if (!json.download_url.includes('300-prompt')) throw new Error(`download_url sai: ${json.download_url}`);
  });

  // TEST 8: Product Detail Page
  await test('8. Trang chi tiết sản phẩm /san-pham/300-prompt-ai-cam-tay-chi-viec-da-nganh-nghe', async () => {
    const res = await makeRequest('GET', '/san-pham/300-prompt-ai-cam-tay-chi-viec-da-nganh-nghe');
    if (res.status !== 200) throw new Error(`HTTP status ${res.status}`);
    if (!res.body.includes('300 PROMPT') && !res.body.includes('300-prompt')) {
      throw new Error('Nội dung trang không chứa tiêu đề 300 Prompt');
    }
  });

  // TEST 9: Products Catalog Page
  await test('9. Trang danh mục sản phẩm /san-pham', async () => {
    const res = await makeRequest('GET', '/san-pham');
    if (res.status !== 200) throw new Error(`HTTP status ${res.status}`);
  });

  // TEST 10: Affiliate Page with 300 Prompt Preset
  await test('10. Trang Affiliate /affiliate có kịch bản và preset link 300 Prompt', async () => {
    const res = await makeRequest('GET', '/affiliate');
    if (res.status !== 200) throw new Error(`HTTP status ${res.status}`);
    if (!res.body.includes('300 Prompt') && !res.body.includes('300-prompt')) {
      throw new Error('Thiếu nội dung 300 Prompt trên trang Affiliate');
    }
  });

  console.log('\n====================================================');
  console.log(`📊 KẾT QUẢ KIỂM THỬ: ${passed}/${passed + failed} bài test ĐẠT (${Math.round((passed / (passed + failed)) * 100)}%)`);
  if (failed === 0) {
    console.log('🎉 100% QA TESTS PASSED! HỆ THỐNG QUÀ TẶNG 300 PROMPT HOẠT ĐỘNG HOÀN HẢO.');
  } else {
    console.log(`⚠️ Có ${failed} bài test chưa đạt, cần rà soát lại!`);
  }
  console.log('====================================================');
}

runTests();
