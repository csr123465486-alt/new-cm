import type { Metadata } from 'next';

const BASE_URL = 'https://www.cmco.kr'; // 실제 도메인으로 교체

interface MetaOptions {
  title: string;
  description: string;
  path?: string;
}

export function createMetadata({ title, description, path = '' }: MetaOptions): Metadata {
  const fullTitle = `${title} | 주식회사 씨엠`;
  const url = `${BASE_URL}${path}`;
  return {
    title: fullTitle,
    description,
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: '주식회사 씨엠',
      locale: 'ko_KR',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
    },
    alternates: { canonical: url },
  };
}

export const DEFAULT_META = {
  title: '주식회사 씨엠 | AI 예지보전 스마트팩토리 솔루션',
  description:
    'CM은 독자적인 하드웨어와 AI 소프트웨어를 통합하여 자동차, 중공업, 2차전지 산업에 최적화된 예지보전 솔루션을 제공합니다.',
};
