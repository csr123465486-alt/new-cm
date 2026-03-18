# 주식회사 씨엠 공식 홈페이지

> Next.js 14 (App Router) + TypeScript + Tailwind CSS

## 🚀 시작하기

### 1. 의존성 설치
```bash
npm install
```

### 2. 환경 변수 설정
```bash
cp .env.local.example .env.local
# .env.local 파일을 열어 RESEND_API_KEY 등을 입력
```

### 3. 영상 파일 배치
`0313.mp4` 파일을 `public/video/` 폴더에 복사하세요.

### 4. 개발 서버 실행
```bash
npm run dev
# http://localhost:3000
```

## 📁 폴더 구조

```
src/
├── app/
│   ├── layout.tsx        # 루트 레이아웃 (Header + Footer)
│   ├── page.tsx          # 메인 (index)
│   ├── about/page.tsx    # 회사소개
│   ├── product/page.tsx  # 제품소개
│   ├── industry/page.tsx # 적용산업
│   ├── contents/page.tsx # 컨텐츠 + 문의
│   └── api/contact/route.ts  # 이메일 전송 API
├── components/
│   ├── layout/   Header, Footer
│   ├── ui/       TabMenu
│   ├── sections/ HeroSection, MarqueeSection, TiltCard
│   └── forms/    ContactForm
├── lib/
│   ├── metadata.ts   SEO 유틸
│   ├── validators.ts Zod 스키마
│   └── mailer.ts     Resend 이메일
├── styles/globals.css
└── types/index.ts
```

## 📧 이메일 설정 (Resend)

1. [resend.com](https://resend.com) 가입 후 API Key 발급
2. 도메인 인증 (선택, 없으면 `onboarding@resend.dev` 사용)
3. `.env.local` 에 `RESEND_API_KEY` 입력

## 🌐 Vercel 배포

```bash
# Vercel CLI
npm i -g vercel
vercel --prod
```

환경 변수는 Vercel Dashboard → Settings → Environment Variables에 동일하게 추가.
