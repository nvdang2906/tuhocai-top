'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import {
  Search,
  Copy,
  Check,
  ExternalLink,
  Sparkles,
  Download,
  MessageCircle,
  X,
  ChevronRight,
  Building2,
  Megaphone,
  Clapperboard,
  Flower2,
  ShoppingBag,
  Home,
  HeartPulse,
  ShieldAlert,
  Briefcase,
  Cpu,
  ArrowRight,
  RotateCcw,
  Wand2,
  Layers,
  BookOpen,
  Filter,
} from 'lucide-react';

interface PromptItem {
  id: number;
  promptNumber: string;
  title: string;
  fullTitle: string;
  categoryId: string;
  categoryName: string;
  categoryType: string;
  template: string;
  variables: string[];
  variablesCount: number;
  preview: string;
}

interface CategoryOption {
  id: string;
  name: string;
  icon: string;
}

interface PromptLibraryClientProps {
  initialData: {
    total: number;
    categories: CategoryOption[];
    prompts: PromptItem[];
  };
}

// Icon mapper for categories
function CategoryIcon({ id, className = 'w-4 h-4' }: { id: string; className?: string }) {
  switch (id) {
    case 'business':
      return <Building2 className={className} />;
    case 'marketing':
      return <Megaphone className={className} />;
    case 'creator':
      return <Clapperboard className={className} />;
    case 'spa':
      return <Flower2 className={className} />;
    case 'ecommerce':
      return <ShoppingBag className={className} />;
    case 'realestate':
      return <Home className={className} />;
    case 'health':
      return <HeartPulse className={className} />;
    case 'finance':
      return <ShieldAlert className={className} />;
    case 'office':
      return <Briefcase className={className} />;
    case 'sales':
      return <Cpu className={className} />;
    default:
      return <Sparkles className={className} />;
  }
}

// Helper: generate smart mock data for variables
function getMockValueForVariable(v: string): string {
  const upper = v.toUpperCase();
  if (upper.includes('TÊN') && upper.includes('PHẨM')) return 'Khóa Học Video AI Ngắn Triệu View';
  if (upper.includes('THƯƠNG HIỆU') || upper.includes('TÊN')) return 'Tự Học AI';
  if (upper.includes('NGÀNH')) return 'Đào tạo & Công cụ AI thực chiến';
  if (upper.includes('GIÁ')) return '299.000 đ';
  if (upper.includes('KHÁCH HÀNG') || upper.includes('ĐỐI TƯỢNG')) return 'Chủ shop kinh doanh và Content Creator';
  if (upper.includes('NỖI ĐAU') || upper.includes('VẤN ĐỀ')) return 'Bí ý tưởng kịch bản, quay video mất 3 ngày không ai xem';
  if (upper.includes('LỢI ÍCH') || upper.includes('GIẢI PHÁP')) return 'Tự tạo video bán hàng 30s từ 1 bức ảnh tĩnh trong 15 phút';
  if (upper.includes('KHU VỰC') || upper.includes('ĐỊA CHỈ')) return 'Toàn quốc (Học & Thực hành Online)';
  if (upper.includes('LINK') || upper.includes('THÔNG TIN')) return 'https://tuhocai.top';
  if (upper.includes('VỊ TRÍ') || upper.includes('NGHỀ')) return 'Trợ lý Marketing & Tự động hóa AI';
  if (upper.includes('TỶ LỆ')) return '9:16 (dọc cho TikTok & Reels)';
  if (upper.includes('TRANG PHỤC') || upper.includes('BỐI CẢNH')) return 'Vest xanh navy công sở sang trọng, phông nền văn phòng hiện đại';
  return `Giá trị mẫu cho [${v}]`;
}

export default function PromptLibraryClient({ initialData }: PromptLibraryClientProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [activePrompt, setActivePrompt] = useState<PromptItem | null>(null);
  const [variableInputs, setVariableInputs] = useState<Record<string, string>>({});
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [modalCopied, setModalCopied] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const ITEMS_PER_PAGE = 18;

  // Available types
  const types = useMemo(() => {
    const set = new Set<string>();
    initialData.prompts.forEach((p) => {
      if (p.categoryType) set.add(p.categoryType);
    });
    return ['all', ...Array.from(set)];
  }, [initialData.prompts]);

  // Filtering prompts
  const filteredPrompts = useMemo(() => {
    return initialData.prompts.filter((p) => {
      // Category filter
      if (selectedCat !== 'all' && p.categoryId !== selectedCat) return false;
      // Type filter
      if (selectedType !== 'all' && p.categoryType !== selectedType) return false;
      // Search query filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const inTitle = p.title.toLowerCase().includes(q);
        const inNum = p.promptNumber.toLowerCase().includes(q);
        const inTemplate = p.template.toLowerCase().includes(q);
        const inVars = p.variables.some((v) => v.toLowerCase().includes(q));
        const inCat = p.categoryName.toLowerCase().includes(q);
        if (!inTitle && !inNum && !inTemplate && !inVars && !inCat) return false;
      }
      return true;
    });
  }, [initialData.prompts, selectedCat, selectedType, searchQuery]);

  // Reset page on filter change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCat, selectedType]);

  // Paginated prompts
  const paginatedPrompts = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredPrompts.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredPrompts, currentPage]);

  const totalPages = Math.ceil(filteredPrompts.length / ITEMS_PER_PAGE);

  // Open modal and initialize variables
  const handleOpenPromptModal = (prompt: PromptItem) => {
    setActivePrompt(prompt);
    const initialVars: Record<string, string> = {};
    prompt.variables.forEach((v) => {
      initialVars[v] = '';
    });
    setVariableInputs(initialVars);
    setModalCopied(false);
  };

  // Close modal
  const handleCloseModal = () => {
    setActivePrompt(null);
    setVariableInputs({});
    setModalCopied(false);
  };

  // Fill mock values
  const handleFillMockData = () => {
    if (!activePrompt) return;
    const mocks: Record<string, string> = {};
    activePrompt.variables.forEach((v) => {
      mocks[v] = getMockValueForVariable(v);
    });
    setVariableInputs(mocks);
  };

  // Reset variables
  const handleResetVariables = () => {
    if (!activePrompt) return;
    const empties: Record<string, string> = {};
    activePrompt.variables.forEach((v) => {
      empties[v] = '';
    });
    setVariableInputs(empties);
  };

  // Computed generated prompt with replaced variables
  const generatedPrompt = useMemo(() => {
    if (!activePrompt) return '';
    let text = activePrompt.template;
    Object.entries(variableInputs).forEach(([key, val]) => {
      if (val && val.trim()) {
        // Replace all occurrences of [key]
        text = text.replaceAll(`[${key}]`, val.trim());
      }
    });
    return text;
  }, [activePrompt, variableInputs]);

  // Copy raw prompt from card
  const handleCopyCard = (e: React.MouseEvent, prompt: PromptItem) => {
    e.stopPropagation();
    navigator.clipboard.writeText(prompt.template);
    setCopiedId(prompt.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Copy modal generated prompt
  const handleCopyModal = () => {
    navigator.clipboard.writeText(generatedPrompt);
    setModalCopied(true);
    setTimeout(() => setModalCopied(false), 2500);
  };

  // Open in ChatGPT
  const handleOpenChatGPT = () => {
    navigator.clipboard.writeText(generatedPrompt);
    const encoded = encodeURIComponent(generatedPrompt);
    // ChatGPT supports query parameter q for initial prompt
    window.open(`https://chatgpt.com/?q=${encoded}`, '_blank');
  };

  // Open in Claude
  const handleOpenClaude = () => {
    navigator.clipboard.writeText(generatedPrompt);
    window.open('https://claude.ai/new', '_blank');
  };

  return (
    <div className="min-h-screen pb-20 transition-colors duration-200">
      {/* 1. TOP HERO BANNER */}
      <section className="relative pt-8 sm:pt-12 pb-8 border-b border-slate-200 dark:border-white/10 cyber-grid radial-spotlight">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-center">
          {/* Breadcrumb */}
          <nav className="flex items-center justify-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-mono">
            <Link href="/" className="hover:text-indigo-600 dark:hover:text-white transition-colors">
              Trang chủ
            </Link>
            <span>/</span>
            <Link href="/san-pham" className="hover:text-indigo-600 dark:hover:text-white transition-colors">
              Kho tài nguyên
            </Link>
            <span>/</span>
            <span className="text-indigo-600 dark:text-cyan-400 font-bold">Web App 300 Prompt</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-700 dark:text-cyan-300 text-xs font-mono font-bold shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span>CÔNG CỤ TƯƠNG TÁC MIỄN PHÍ // 300 MASTER PROMPTS</span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight max-w-4xl mx-auto">
            Bách Khoa Toàn Thư 300 Prompt AI <br />
            <span className="bg-gradient-to-r from-indigo-600 via-cyan-500 to-emerald-500 bg-clip-text text-transparent">
              Cầm Tay Chỉ Việc — Đa Ngành Nghề
            </span>
          </h1>

          <p className="text-xs sm:text-sm md:text-base text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Chọn ngành nghề ➔ Điền thông tin vào form ➔ Hệ thống tự động ráp thành câu lệnh hoàn chỉnh không còn dấu ngoặc để bạn sao chép hoặc mở thẳng vào ChatGPT.
          </p>

          {/* Quick Offline Download & Community Links */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href="/downloads/300-prompt-ai-cam-tay-chi-viec-da-nganh-nghe.docx"
              download
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-white/5 border border-slate-300 dark:border-white/10 hover:border-indigo-400 text-slate-800 dark:text-slate-200 text-xs font-bold shadow-xs transition-all active:scale-95"
            >
              <Download className="w-4 h-4 text-indigo-600 dark:text-cyan-400" />
              <span>Tải Bản Word (.docx)</span>
            </a>

            <a
              href="/downloads/300-prompt-ai-cam-tay-chi-viec-da-nganh-nghe.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-white/5 border border-slate-300 dark:border-white/10 hover:border-emerald-400 text-slate-800 dark:text-slate-200 text-xs font-bold shadow-xs transition-all active:scale-95"
            >
              <Download className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>Tải Bản PDF (.pdf)</span>
            </a>

            <a
              href="https://zalo.me/g/tuhocai"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-sm transition-all active:scale-95"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Nhóm Zalo Nhận Prompt Mới</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. FILTER & SEARCH CONTROL BAR */}
      <section className="sticky top-16 z-30 bg-white/95 dark:bg-[#09090b]/95 backdrop-blur-xl border-b border-slate-200 dark:border-white/10 py-3 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          {/* Search Box & Type Selector */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm prompt theo từ khóa (VD: Facebook, Spa, Livestream, Excel, BĐS, Tuyển dụng...)..."
                className="w-full pl-9 pr-8 py-2 rounded-xl bg-slate-100 dark:bg-white/[0.05] border border-slate-300 dark:border-white/10 text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-indigo-600 transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 dark:hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Type selector */}
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="text-[11px] font-mono text-slate-400 uppercase hidden md:inline">Loại hình:</span>
              <div className="flex flex-wrap gap-1">
                {types.map((t) => (
                  <button
                    key={t}
                    onClick={() => setSelectedType(t)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      selectedType === t
                        ? 'bg-indigo-600 text-white font-bold'
                        : 'bg-slate-100 dark:bg-white/[0.05] text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {t === 'all' ? 'Tất cả loại' : t}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Industry Pills Carousel */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar scrollbar-none pb-1 text-xs">
            {initialData.categories.map((cat) => {
              const isSelected = selectedCat === cat.id;
              const count =
                cat.id === 'all'
                  ? initialData.prompts.length
                  : initialData.prompts.filter((p) => p.categoryId === cat.id).length;

              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCat(cat.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all border shrink-0 ${
                    isSelected
                      ? 'bg-gradient-to-r from-indigo-600 to-cyan-600 text-white border-transparent shadow-sm'
                      : 'bg-slate-50 dark:bg-white/[0.03] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-white/10 hover:border-indigo-400 dark:hover:border-white/20'
                  }`}
                >
                  <CategoryIcon id={cat.id} className="w-3.5 h-3.5" />
                  <span>{cat.name}</span>
                  <span
                    className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${
                      isSelected ? 'bg-white/25 text-white' : 'bg-slate-200 dark:bg-white/10 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. PROMPTS GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        {/* Counter & Active Filter Pills */}
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <div>
            Tìm thấy <strong className="text-slate-900 dark:text-white font-mono">{filteredPrompts.length}</strong> / {initialData.total} câu lệnh phù hợp
          </div>

          {(selectedCat !== 'all' || selectedType !== 'all' || searchQuery) && (
            <button
              onClick={() => {
                setSelectedCat('all');
                setSelectedType('all');
                setSearchQuery('');
              }}
              className="text-indigo-600 dark:text-cyan-400 hover:underline flex items-center gap-1 font-bold"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Đặt lại bộ lọc</span>
            </button>
          )}
        </div>

        {/* Grid Container */}
        {filteredPrompts.length === 0 ? (
          <div className="text-center py-16 space-y-4 bento-card p-8 border border-dashed border-slate-300 dark:border-white/15">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 flex items-center justify-center mx-auto">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Không tìm thấy prompt phù hợp</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
              Hãy thử tìm với từ khóa ngắn gọn hơn hoặc chọn danh mục &quot;Tất Cả&quot;.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {paginatedPrompts.map((p) => {
              return (
                <div
                  key={p.id}
                  onClick={() => handleOpenPromptModal(p)}
                  className="bento-card p-5 border border-slate-200 dark:border-white/10 hover:border-indigo-500/60 transition-all cursor-pointer flex flex-col justify-between group shadow-sm hover:shadow-md"
                >
                  <div className="space-y-3">
                    {/* Header line: Prompt Number & Industry Badge */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-black text-indigo-600 dark:text-cyan-400">
                        {p.promptNumber}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-100 dark:bg-white/[0.05] text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-white/10 truncate max-w-[170px]">
                        <CategoryIcon id={p.categoryId} className="w-2.5 h-2.5 shrink-0" />
                        <span className="truncate">{p.categoryName}</span>
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white leading-snug group-hover:text-indigo-600 dark:group-hover:text-cyan-400 transition-colors line-clamp-2">
                      {p.title}
                    </h3>

                    {/* Body preview */}
                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed font-mono bg-slate-50 dark:bg-black/30 p-2.5 rounded-xl border border-slate-100 dark:border-white/5">
                      {p.preview}
                    </p>
                  </div>

                  {/* Footer Action & Variables indicator */}
                  <div className="pt-4 mt-3 border-t border-slate-100 dark:border-white/5 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      <Wand2 className="w-3.5 h-3.5 text-amber-500" />
                      <span>{p.variablesCount} biến cần điền</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={(e) => handleCopyCard(e, p)}
                        className="p-1.5 rounded-lg bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-600 dark:text-slate-300 transition-colors"
                        title="Copy nhanh câu lệnh gốc"
                      >
                        {copiedId === p.id ? (
                          <Check className="w-3.5 h-3.5 text-emerald-500" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>

                      <span className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 dark:text-cyan-400 group-hover:translate-x-0.5 transition-transform">
                        Tùy biến <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* 4. PAGINATION */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 pt-6">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="px-3 py-1.5 rounded-xl border border-slate-300 dark:border-white/10 text-xs font-bold text-slate-700 dark:text-slate-300 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-100 dark:hover:bg-white/5"
            >
              Trang trước
            </button>
            <span className="text-xs font-mono font-bold text-slate-600 dark:text-slate-400 px-3">
              Trang {currentPage} / {totalPages}
            </span>
            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="px-3 py-1.5 rounded-xl border border-slate-300 dark:border-white/10 text-xs font-bold text-slate-700 dark:text-slate-300 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-100 dark:hover:bg-white/5"
            >
              Trang sau
            </button>
          </div>
        )}
      </section>

      {/* 5. CONTEXTUAL UPSELL FOOTER BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="rounded-3xl bg-gradient-to-br from-indigo-950 via-slate-900 to-indigo-900 p-6 sm:p-10 border-2 border-indigo-500/40 text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-mono font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                TỰ ĐỘNG HÓA TỪ PROMPT THÀNH WORKFLOW CHẠY THẬT
              </span>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
                Không Chỉ Dừng Lại Ở Việc Gõ Lệnh Thủ Công...
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
                Nếu bạn muốn AI tự động lấy prompt, sinh kịch bản và đăng bài lên Facebook, Zalo, WordPress 24/7 mà không cần mở ChatGPT copy-paste mỗi ngày, hãy tham khảo các giải pháp n8n đóng gói sẵn của Tự Học AI.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
              <Link
                href="/san-pham"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-2xl bg-gradient-to-r from-indigo-500 via-indigo-600 to-cyan-500 hover:opacity-90 text-white font-black text-xs sm:text-sm shadow-xl transition-all"
              >
                <span>Khám Phá Kho Workflow & Skill</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/thanh-toan?pid=PACK-OFFICE-069"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-2xl bg-white/10 hover:bg-white/15 text-white font-bold text-xs border border-white/20 transition-all text-center"
              >
                <span>Bộ AI Văn Phòng 4.0 (69k)</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. INTERACTIVE MODAL / VARIABLE FILLER */}
      {activePrompt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-3xl max-h-[90vh] rounded-3xl bg-white dark:bg-[#111116] border-2 border-slate-300 dark:border-white/20 shadow-2xl flex flex-col overflow-hidden text-left">
            {/* Modal Header */}
            <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-white/10 flex items-center justify-between gap-3 bg-slate-50 dark:bg-white/[0.02]">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-black text-indigo-600 dark:text-cyan-400">
                    {activePrompt.promptNumber}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-200 dark:bg-white/10 text-slate-700 dark:text-slate-300">
                    {activePrompt.categoryName}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white line-clamp-1">
                  {activePrompt.title}
                </h3>
              </div>

              <button
                onClick={handleCloseModal}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-white/10 transition-colors"
                aria-label="Đóng"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body: Two columns on desktop */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
              {/* Variable Input Section */}
              {activePrompt.variables.length > 0 && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-1.5 font-mono">
                      <Wand2 className="w-3.5 h-3.5 text-amber-500" />
                      Điền thông tin của bạn ({activePrompt.variables.length} biến số):
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleFillMockData}
                        className="text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1"
                      >
                        <span>🎲 Điền dữ liệu mẫu</span>
                      </button>
                      <span className="text-slate-300 dark:text-white/20">•</span>
                      <button
                        type="button"
                        onClick={handleResetVariables}
                        className="text-xs text-slate-500 dark:text-slate-400 hover:underline"
                      >
                        Xóa trắng
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activePrompt.variables.map((variable) => (
                      <div key={variable} className="space-y-1">
                        <label className="block text-[11px] font-mono font-bold text-slate-600 dark:text-slate-400 truncate">
                          [{variable}]
                        </label>
                        <input
                          type="text"
                          value={variableInputs[variable] || ''}
                          onChange={(e) =>
                            setVariableInputs({ ...variableInputs, [variable]: e.target.value })
                          }
                          placeholder={`Nhập ${variable.toLowerCase()}...`}
                          className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#09090b] border border-slate-300 dark:border-white/15 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-indigo-600 transition-colors"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Generated Prompt Preview */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white font-mono flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-indigo-500" />
                    Câu lệnh hoàn chỉnh (Sẵn sàng gửi AI):
                  </span>
                  <span className="text-[11px] text-slate-400 font-mono">
                    {generatedPrompt.length} ký tự
                  </span>
                </div>

                <div className="relative rounded-2xl bg-slate-900 dark:bg-black p-4 text-xs font-mono text-slate-200 leading-relaxed border border-slate-800 dark:border-white/10 max-h-60 overflow-y-auto whitespace-pre-wrap selection:bg-indigo-600 selection:text-white">
                  {generatedPrompt}
                </div>
              </div>
            </div>

            {/* Modal Footer: Action Buttons */}
            <div className="p-4 sm:p-5 border-t border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.02] flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="text-xs text-slate-500 dark:text-slate-400 font-mono hidden sm:inline">
                * Tự động sao chép vào bộ nhớ đệm
              </span>

              <div className="flex items-center gap-2.5 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={handleCopyModal}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md transition-all active:scale-95"
                >
                  {modalCopied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-300" />
                      <span>Đã Sao Chép!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Sao Chép Câu Lệnh</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleOpenChatGPT}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all active:scale-95"
                  title="Sao chép và mở trực tiếp ChatGPT"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Mở Trên ChatGPT</span>
                </button>

                <button
                  type="button"
                  onClick={handleOpenClaude}
                  className="hidden md:inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-md transition-all active:scale-95"
                  title="Mở Trên Claude"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Claude</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
