import type { Metadata } from 'next';
import PromptLibraryClient from './PromptLibraryClient';
import promptsData from '@/data/prompts300.json';

export const metadata: Metadata = {
  title: 'Kho 300 Prompt AI Cầm Tay Chỉ Việc — Đa Ngành Nghề | Tự Học AI',
  description: 'Bộ công cụ tương tác 300 Prompt AI thực chiến cho Doanh nghiệp, Marketing, Bán hàng, Spa, BĐS, Sức khỏe & Dân văn phòng. Điền thông tin tự động, copy 1-click hoặc mở trực tiếp trên ChatGPT.',
  alternates: {
    canonical: '/cong-cu/300-prompt-ai',
  },
  openGraph: {
    title: 'Kho 300 Prompt AI Cầm Tay Chỉ Việc — Đa Ngành Nghề | Tự Học AI',
    description: 'Bộ công cụ tương tác 300 Prompt AI thực chiến cho Doanh nghiệp, Marketing, Bán hàng, Spa, BĐS, Sức khỏe & Dân văn phòng.',
    url: 'https://www.tuhocai.top/cong-cu/300-prompt-ai',
    images: [
      {
        url: '/images/products/300-prompt-ai-da-nganh.svg',
        width: 1200,
        height: 630,
        alt: 'Kho 300 Prompt AI Đa Ngành Nghề',
      },
    ],
  },
};

export default function PromptToolPage() {
  return <PromptLibraryClient initialData={promptsData as any} />;
}
