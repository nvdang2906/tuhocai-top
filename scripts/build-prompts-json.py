import zipfile, xml.etree.ElementTree as ET, re, json, os

src_docx = r'D:\javis\server\.staging\300 PROMPT AI _CẦM TAY CHỈ VIỆC_ ĐA NGÀNH NGHỀ_2.docx'

with zipfile.ZipFile(src_docx) as z:
    xml_content = z.read('word/document.xml')
    tree = ET.fromstring(xml_content)
    paragraphs = []
    for p in tree.iter('{http://schemas.openxmlformats.org/wordprocessingml/2006/main}p'):
        text = ''.join([elem.text for elem in p.iter() if elem.text]).strip()
        if text:
            paragraphs.append(text)

print(f'Total paragraphs extracted: {len(paragraphs)}')

# Identify prompt header indices
prompt_headers = []
for i, p in enumerate(paragraphs):
    m = re.match(r'^(?:PROMPT|Prompt)\s+(\d+)[\s–—\-:]*(.*)', p)
    if m:
        pnum = int(m.group(1))
        title = m.group(2).strip()
        prompt_headers.append((i, pnum, title))

print(f'Found {len(prompt_headers)} prompt headers')

# Category mapping
def get_category_info(pnum):
    if 1 <= pnum <= 10:
        return 'business', 'Khởi Động: Doanh Nghiệp', 'Quản trị'
    elif 11 <= pnum <= 15:
        return 'spa', 'Khởi Động: Spa & Làm Đẹp', 'Dịch vụ'
    elif 16 <= pnum <= 25:
        return 'ecommerce', 'Khởi Động: Kinh Doanh Online', 'Bán hàng'
    elif 26 <= pnum <= 30:
        return 'realestate', 'Khởi Động: Bất Động Sản', 'Tư vấn'
    elif 31 <= pnum <= 35:
        return 'health', 'Khởi Động: Sức Khỏe & Bảo Hiểm', 'Tư vấn'
    elif 36 <= pnum <= 50:
        return 'office', 'Khởi Động: Văn Phòng & Freelance', 'Văn phòng'
    elif 51 <= pnum <= 75:
        return 'business', 'Quản Trị & Phát Triển Doanh Nghiệp', 'Quản trị'
    elif 76 <= pnum <= 100:
        return 'marketing', 'Marketing & Xây Kênh Đa Nền Tảng', 'Marketing'
    elif 101 <= pnum <= 125:
        return 'creator', 'Hình Ảnh, Thiết Kế & Video AI', 'Sáng tạo'
    elif 126 <= pnum <= 150:
        return 'spa', 'Spa, Thẩm Mỹ & Chăm Sóc Sắc Đẹp', 'Dịch vụ'
    elif 151 <= pnum <= 175:
        return 'ecommerce', 'Kinh Doanh Online & E-Commerce', 'Bán hàng'
    elif 176 <= pnum <= 200:
        return 'realestate', 'Bất Động Sản & Môi Giới', 'Tư vấn'
    elif 201 <= pnum <= 225:
        return 'health', 'Sức Khỏe & Chăm Sóc Sức Khỏe', 'Tư vấn'
    elif 226 <= pnum <= 250:
        return 'finance', 'Bảo Hiểm & Tài Chính Cá Nhân', 'Tư vấn'
    elif 251 <= pnum <= 275:
        return 'office', 'Văn Phòng, Nhân Sự & Freelancer', 'Văn phòng'
    else: # 276 <= pnum <= 300
        return 'sales', 'Bán Hàng, CSKH & Tự Động Hóa', 'Bán hàng'

# Collect prompts
prompts_list = []
total = len(prompt_headers)

for idx in range(total):
    p_idx, pnum, ptitle = prompt_headers[idx]
    next_idx = prompt_headers[idx+1][0] if idx + 1 < total else len(paragraphs)
    
    # Body lines
    body_lines = paragraphs[p_idx+1 : next_idx]
    
    # Filter out potential section headers in body
    clean_body = []
    for line in body_lines:
        if line.startswith('PHẦN ') and len(line) < 60:
            continue
        if line.startswith('===') or line.startswith('---'):
            continue
        clean_body.append(line)
        
    template_text = '\n'.join(clean_body).strip()
    
    # Extract variables in brackets [ ... ]
    raw_vars = re.findall(r'\[([^\]]+)\]', template_text)
    # unique variables preserving order
    variables = []
    for v in raw_vars:
        v_clean = v.strip()
        if v_clean and v_clean not in variables:
            variables.append(v_clean)
            
    cat_id, cat_name, cat_type = get_category_info(pnum)
    
    # If title is empty, infer from first line of template
    display_title = ptitle
    if not display_title:
        first_line = clean_body[0] if clean_body else f'Prompt số {pnum}'
        display_title = first_line[:60] + ('...' if len(first_line) > 60 else '')
        
    prompts_list.append({
        'id': pnum,
        'promptNumber': f'PROMPT {pnum:02d}',
        'title': display_title,
        'fullTitle': f'PROMPT {pnum:02d} – {display_title}',
        'categoryId': cat_id,
        'categoryName': cat_name,
        'categoryType': cat_type,
        'template': template_text,
        'variables': variables,
        'variablesCount': len(variables),
        'preview': clean_body[0] if clean_body else ''
    })

print(f'Successfully processed {len(prompts_list)} prompts!')

# Categories summary list
categories = [
    {'id': 'all', 'name': 'Tất Cả (300 Prompts)', 'icon': 'Sparkles'},
    {'id': 'business', 'name': 'Quản Trị Doanh Nghiệp', 'icon': 'Building2'},
    {'id': 'marketing', 'name': 'Marketing & Xây Kênh', 'icon': 'Megaphone'},
    {'id': 'creator', 'name': 'Hình Ảnh & Video AI', 'icon': 'Clapperboard'},
    {'id': 'spa', 'name': 'Spa & Làm Đẹp', 'icon': 'Flower2'},
    {'id': 'ecommerce', 'name': 'Kinh Doanh Online', 'icon': 'ShoppingBag'},
    {'id': 'realestate', 'name': 'Bất Động Sản', 'icon': 'Home'},
    {'id': 'health', 'name': 'Sức Khỏe & Y Tế', 'icon': 'HeartPulse'},
    {'id': 'finance', 'name': 'Bảo Hiểm & Tài Chính', 'icon': 'ShieldAlert'},
    {'id': 'office', 'name': 'Dân Văn Phòng & HR', 'icon': 'Briefcase'},
    {'id': 'sales', 'name': 'Bán Hàng & Tự Động Hóa', 'icon': 'Cpu'},
]

output_data = {
    'total': len(prompts_list),
    'categories': categories,
    'prompts': prompts_list
}

# Write to destinations
destinations = [
    r'D:\ai-website-cloner-template\src\data\prompts300.json',
    r'D:\tuhocai-top\src\data\prompts300.json',
    r'D:\ai-website-cloner-template\public\data\prompts300.json',
    r'D:\tuhocai-top\public\data\prompts300.json'
]

for dst in destinations:
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    with open(dst, 'w', encoding='utf-8') as f:
        json.dump(output_data, f, ensure_ascii=False, indent=2)
    print(f'Saved JSON to: {dst} ({os.path.getsize(dst)} bytes)')
