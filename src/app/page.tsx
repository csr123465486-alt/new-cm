import type { Metadata } from 'next'
import Link from 'next/link'
import { defaultMetadata } from '@/lib/metadata'
import HeroSection from '@/components/sections/HeroSection'
import MarqueeSection from '@/components/sections/MarqueeSection'
import TiltCard from '@/components/sections/TiltCard'

export const metadata: Metadata = defaultMetadata

const whyCards = [
  {
    title: '독자적 H/W 설계',
    description: '최대 200kHz 초고속 샘플링 모듈과 극한의 현장 환경을 견디는 강력한 내구성',
    image: 'https://i.imgur.com/IMWv841.jpeg',
  },
  {
    title: '실시간 AI 분석',
    description: '단 1시간의 자율 학습만으로 설비의 미세한 이상 징후와 불량을 즉각 판별',
    image: 'https://i.imgur.com/5uMryPI.png',
  },
  {
    title: '완벽한 수직 계열화',
    description: '현장 센싱부터 시각화 대시보드, 인터록 제어까지 지연 없는 통합 아키텍처 제공',
    image: 'https://i.imgur.com/VkwOsd1.jpeg',
  },
]

const industryCards = [
  {
    title: '자동차 산업',
    description: '차체 용접 불량 검출 및 모터 조립 검사',
    image: 'https://i.imgur.com/ME4TZhs.jpeg',
    href: '/industry',
  },
  {
    title: '중공업·조선 산업',
    description: '대형 구조물 아크 용접 심층 결함 탐지',
    image: 'https://i.imgur.com/LT8vVlh.jpeg',
    href: '/industry',
  },
  {
    title: '2차 전지 산업',
    description: '배터리 초정밀 용접 검사 및 예지 보전',
    image: 'https://i.imgur.com/IQiK4Qs.jpeg',
    href: '/industry',
  },
]

const techSteps = [
  {
    step: 'STEP 1', title: '산업 설비',
    desc: '제조 공장에서 작동하는 설비는 진동, 전류, 온도 등 다양한 물리 신호를 발생시킵니다. 이 신호 안에는 설비 상태와 품질 정보가 숨겨져 있습니다.',
    points: ['공장 자동화 라인', '용접 설비', '모터 및 구동계'],
  },
  {
    step: 'STEP 2', title: '센서 데이터 수집',
    desc: 'CM 솔루션은 고정밀 산업용 센서를 통해 설비에서 발생하는 다양한 물리적 변화 신호를 지연 없이 실시간으로 수집합니다.',
    points: ['진동 및 전류 데이터', '설비 회전 및 온도', '비정상 음향 탐지'],
  },
  {
    step: 'STEP 3', title: '고속 데이터 수집 (DAQ)',
    desc: '수집된 신호는 CM의 독자적인 고속 DAQ 장치로 처리됩니다. 초고속 샘플링을 통해 찰나의 미세한 이상 신호까지 정확히 포착합니다.',
    points: ['200kHz 초고속 샘플링', '현장 노이즈 필터링', '초정밀 신호 전처리'],
  },
  {
    step: 'STEP 4', title: 'Edge AI 분석',
    desc: '정제된 신호 데이터는 현장의 Edge AI 엔진을 통해 실시간으로 분석됩니다. AI가 정상 패턴을 학습하여 미세한 결함을 자동으로 탐지합니다.',
    points: ['Auto-Trigger 신호 분석', '지능형 패턴 인식 알고리즘', '실시간 딥러닝 병렬 처리'],
  },
  {
    step: 'STEP 5', title: '이상 탐지 및 예측',
    desc: 'AI 분석 결과를 기반으로 설비의 이상 상태를 즉각 탐지합니다. 치명적인 고장이 발생하기 이전에 예지 보전(P/M)을 가능하게 합니다.',
    points: ['예기치 않은 다운타임 방지', '대량 불량품 발생 원천 차단', '전체 공정 수율 및 품질 향상'],
  },
  {
    step: 'STEP 6', title: '스마트 공장 운영',
    desc: '모든 분석 결과는 관리자의 실시간 대시보드로 즉각 제공됩니다. 설비 상태를 직관적으로 모니터링하고 이상 발생 시 즉시 제어합니다.',
    points: ['실시간 가시성 통합 대시보드', '치명적 결함 알람 및 인터록 제어', '유지보수 자동화 데이터 리포트'],
  },
]

export default function HomePage() {
  return (
    <>
      {/* 1. 히어로 (영상 배경) */}
      <HeroSection />

      {/* 2. WHY CHOOSE US */}
      <section className="main-section container" style={{ padding: '80px 0' }}>
        <div className="section-head center">
          <span className="section-tag">WHY CHOOSE US</span>
          <h2 className="main-title">씨엠을 선택해야 하는 이유</h2>
          <p style={{ color: '#666', fontSize: '1.1rem', marginTop: '15px' }}>
            파편화된 기술이 아닌, 완벽하게 통합된 올인원(All-in-One) 솔루션입니다.
          </p>
        </div>
        <div className="grid-3 mobile-slider">
          {whyCards.map((card) => (
            <TiltCard key={card.title} {...card} />
          ))}
        </div>
      </section>

      {/* 3. 적용 분야 */}
      <section style={{ padding: '80px 0', backgroundColor: '#f8f9fa' }}>
        <div className="container">
          <div className="section-head center">
            <span className="section-tag">BUSINESS AREAS</span>
            <h2 className="main-title">현장 맞춤형 적용 분야</h2>
          </div>
          <div className="grid-3 mobile-slider">
            {industryCards.map((card) => (
              <TiltCard key={card.title} {...card} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. 파트너사 마퀴 */}
      <MarqueeSection />

      {/* 5. CM TECHNOLOGY (STEP 카드) */}
      <section className="container" style={{ padding: '80px 0' }}>
        <div className="section-head center">
          <span className="section-tag">CM TECHNOLOGY</span>
          <h2 className="main-title" style={{ marginBottom: '10px' }}>
            AI 기반 산업 설비 신호 분석 플랫폼
          </h2>
          <h3 style={{ color: 'var(--accent)', fontWeight: 800, fontSize: '1.4rem', marginBottom: '20px' }}>
            기계의 신호를 읽고 고장을 예측합니다.
          </h3>
          <p style={{ color: '#555', fontSize: '1.1rem', lineHeight: 1.7, maxWidth: '800px', margin: '0 auto' }}>
            CM의 산업 AI 플랫폼은 센서 데이터 수집부터 AI 분석, 설비 진단, 공장 운영까지<br />
            제조 현장의 모든 데이터를 지능적으로 연결합니다.
          </p>
        </div>

        <div className="grid-3">
          {techSteps.map((s) => (
            <div key={s.step} className="tech-card">
              <span className="step-badge">{s.step}</span>
              <h4>{s.title}</h4>
              <p>{s.desc}</p>
              <div className="tech-points">
                {s.points.map((pt) => (
                  <span key={pt}>{pt}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. CTA 배너 */}
      <section className="cta-banner">
        <div className="container">
          <h2>산업 현장의 완벽한 지능화,<br />주식회사 씨엠과 함께 시작하세요.</h2>
          <p>현장 맞춤형 솔루션 제안 및 기술 데모(PoC)를 원하신다면 언제든 문의해 주십시오.</p>
          <Link href="/contents?tab=4" className="btn-white">
            솔루션 도입 문의하기 ➔
          </Link>
        </div>
      </section>
    </>
  )
}
