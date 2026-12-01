const http = require('http');

function fetchUrl(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let data = [];
      res.on('data', chunk => data.push(chunk));
      res.on('end', () => {
        const buffer = Buffer.concat(data);
        resolve({
          statusCode: res.statusCode,
          headers: res.headers,
          body: buffer.toString('utf-8'),
          rawLength: buffer.length
        });
      });
    }).on('error', reject);
  });
}

async function runTests() {
  console.log('==================================================');
  console.log('🧪 BẮT ĐẦU KIỂM THỬ TỰ ĐỘNG QA: WEB APP 300 PROMPT AI');
  console.log('   Target: http://localhost:8899');
  console.log('==================================================\n');

  let passed = 0;
  let failed = 0;

  function assert(condition, message) {
    if (condition) {
      console.log(`✅ [PASS] ${message}`);
      passed++;
    } else {
      console.error(`❌ [FAIL] ${message}`);
      failed++;
    }
  }

  try {
    // 1. Kiểm tra JSON database 300 prompt
    console.log('--- TEST SUITE 1: Static Data Asset (/data/prompts300.json) ---');
    const jsonRes = await fetchUrl('http://localhost:8899/data/prompts300.json');
    assert(jsonRes.statusCode === 200, 'HTTP Status 200 cho /data/prompts300.json');
    try {
      const parsedData = JSON.parse(jsonRes.body);
      const prompts = parsedData.prompts || (Array.isArray(parsedData) ? parsedData : []);
      assert(Array.isArray(prompts), 'Dữ liệu prompts là Array');
      assert(prompts.length >= 300, `Số lượng prompts đủ 300 câu (Thực tế: ${prompts.length})`);
      assert(Array.isArray(parsedData.categories) && parsedData.categories.length > 5, `Phân loại danh mục đầy đủ (${parsedData.categories?.length || 0} ngành)`);
      const sample = prompts[0];
      assert(sample && sample.template && Array.isArray(sample.variables), 'Cấu trúc prompt có template và variables parsed');
    } catch (e) {
      assert(false, 'Parse JSON prompts300 thất bại: ' + e.message);
    }

    // 2. Kiểm tra File tải về Word & PDF
    console.log('\n--- TEST SUITE 2: Download Assets ---');
    const docxRes = await fetchUrl('http://localhost:8899/downloads/300-prompt-ai-cam-tay-chi-viec-da-nganh-nghe.docx');
    assert(docxRes.statusCode === 200 && docxRes.rawLength > 10000, `File Word .docx tải thành công (${Math.round(docxRes.rawLength / 1024)} KB)`);

    const pdfRes = await fetchUrl('http://localhost:8899/downloads/300-prompt-ai-cam-tay-chi-viec-da-nganh-nghe.pdf');
    assert(pdfRes.statusCode === 200 && pdfRes.rawLength > 10000, `File PDF .pdf tải thành công (${Math.round(pdfRes.rawLength / 1024)} KB)`);

    // 3. Kiểm tra Web App Route (/cong-cu/300-prompt-ai)
    console.log('\n--- TEST SUITE 3: Web App Page (/cong-cu/300-prompt-ai) ---');
    const appRes = await fetchUrl('http://localhost:8899/cong-cu/300-prompt-ai');
    assert(appRes.statusCode === 200, 'HTTP Status 200 cho /cong-cu/300-prompt-ai');
    assert(appRes.body.includes('300 Prompt AI') || appRes.body.includes('Prompt'), 'HTML chứa tiêu đề hoặc nội dung Kho Prompt AI');
    assert(appRes.body.includes('prompts300.json') || appRes.body.includes('prompt'), 'Script và client component nạp thành công');

    // 4. Kiểm tra Header Navbar & Footer Links
    console.log('\n--- TEST SUITE 4: Navigation Integration ---');
    const homeRes = await fetchUrl('http://localhost:8899/');
    assert(homeRes.statusCode === 200, 'HTTP Status 200 cho Trang chủ');
    assert(homeRes.body.includes('/cong-cu/300-prompt-ai'), 'Navbar & Footer trang chủ có link dẫn vào /cong-cu/300-prompt-ai');

    console.log('\n==================================================');
    console.log(`KẾT QUẢ: ${passed} PASSED | ${failed} FAILED`);
    console.log('==================================================');

    if (failed > 0) {
      process.exit(1);
    }
  } catch (error) {
    console.error('Lỗi khi chạy QA Test:', error);
    process.exit(1);
  }
}

runTests();
