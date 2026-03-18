export const COMPANY = {
  name: '주식회사 씨엠',
  nameEn: 'CM Co., Ltd.',
  ceo: '최 철 훈',
  address: '경상북도 경산시 하양읍 아이웨어로 31, 407호 (경산지식산업지구 내)',
  tel: '053-242-2407',
  telHref: 'tel:0532422407',
  email: 'cm2407@naver.com',
  bizNo: '711-88-00898',
  copyright: '2026 CM Co., Ltd. All rights reserved.',
  logoUrl: 'https://i.imgur.com/XkPSCm5.png',
  gifLogoUrl: 'https://i.imgur.com/pm9J4PI.gif',
  mapImgUrl: 'https://i.imgur.com/4ByoG4Y.jpeg',
} as const;

export const NAV_ITEMS = [
  { label: '회사소개', href: '/about' },
  { label: '제품소개', href: '/product' },
  { label: '적용산업', href: '/industry' },
  { label: '컨텐츠', href: '/contents' },
] as const;
