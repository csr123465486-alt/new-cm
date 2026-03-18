import type { Metadata } from 'next'
import { createMetadata } from '@/lib/metadata'
import TabMenu from '@/components/ui/TabMenu'

export const metadata: Metadata = createMetadata({
  title: '회사소개',
  description: '주식회사 씨엠 회사소개. CEO 인사말, 핵심 경쟁력, 연혁, 인증 및 특허 현황을 확인하세요.',
  path: '/about',
})

const tabs = [
  { id: 'tab-1', label: 'CEO 인사말' },
  { id: 'tab-2', label: '핵심 경쟁력' },
  { id: 'tab-3', label: '적용 분야 및 가치' },
  { id: 'tab-4', label: '회사 연혁' },
  { id: 'tab-5', label: '인증 및 보유 기술' },
]

const history = [
  {
    year: '2026',
    items: [
      'AI 예지 보전 솔루션 글로벌 시장 진출 (북미, 동남아시아 지사 설립 추진)',
      "차세대 초정밀 신호 측정 모듈 'Signal HX-Pro' 시리즈 정식 런칭",
      '국내 주요 2차 전지 셀 메이커 통합 예지 보전 시스템 전사 구축 완료',
    ],
  },
  {
    year: '2025',
    items: [
      "산업통상자원부 주관 '우수 스마트 팩토리 공급 기업' 선정",
      'AI 기반 용접 불량 실시간 검출 시스템(INS LC-AD 시리즈) 자동차 부품 1차 벤더 양산 라인 전면 도입',
      '벤처기업 인증 및 기술혁신형 중소기업(Inno-Biz) 인증 획득',
      '신호 데이터 고속 처리 및 AI 딥러닝 병렬 분석 관련 핵심 특허 3건 등록',
    ],
  },
  {
    year: '2024',
    items: [
      '주식회사 씨엠 부설 AI 비전 및 신호처리 연구소 설립',
      '초고속 샘플링(200kHz) 지원 H/W 데이터 수집 모듈 자체 개발 성공',
      '중공업 및 조선 분야 실증 사업(PoC) 성공적 완료 및 솔루션 상용화 시작',
      '시리즈 A (Series A) 투자 유치 성공',
    ],
  },
  {
    year: '2023',
    items: [
      "'기계 신호 분석 기반 고장 진단 알고리즘' 개발 및 프로토타입 시연",
      '스마트 제조 혁신 추진단 기술 개발 지원 사업 선정',
      '중소벤처기업부 초기창업패키지 최우수 기업 선정',
    ],
  },
  {
    year: '2022',
    items: [
      '주식회사 씨엠 법인 설립',
      '딥러닝 기반 산업용 비정형 데이터 분석 원천 기술 연구 착수',
    ],
  },
]

const certs = [
  { title: 'KC 인증', desc: '방송통신기자재 적합등록 통과. 노이즈가 심한 현장에서도 전자기기 간 간섭 없이 안정적 동작.' },
  { title: 'ISO 9001', desc: '품질경영시스템 인증. 설계부터 개발, 유지보수까지 전 과정 체계적 품질 관리 공인.' },
  { title: 'ISO 14001', desc: '환경경영시스템 인증. 제품 개발/생산 시 환경 영향을 최소화하는 친환경 경영 구축.' },
  { title: 'CE 인증', desc: '유럽연합 통합 안전 규격. 글로벌 수출이 가능한 하드웨어 안전성 및 내구성 기준 충족.' },
  { title: 'Inno-Biz', desc: '기술혁신형 중소기업 인증. 기술 우위를 바탕으로 경쟁력을 확보한 혁신 강소기업.' },
]

const patents = [
  {
    tag: '특허 기술 1',
    title: '비정형 다중 센서 신호를 활용한 설비 이상 징후 조기 탐지 방법',
    desc: '서로 다른 이종 센서(진동, 전류 등)의 데이터를 융합하여 단일 센서의 한계를 극복하고 예측 정확도를 99% 이상으로 끌어올리는 AI 알고리즘 기술입니다.',
  },
  {
    tag: '특허 기술 2',
    title: '산업 환경 맞춤형 고주파 노이즈 동적 필터링 시스템',
    desc: '기계 자체의 진동과 주변 환경에서 발생하는 백색 소음을 AI가 실시간으로 분리하여 순수 이상 신호만 추출하는 고도화된 신호 처리 기술입니다.',
  },
  {
    tag: '특허 기술 3',
    title: 'Auto-Trigger 기반 초고속 데이터 분산 수집 및 압축 전송 시스템',
    desc: '방대한 용량의 고속 샘플링 데이터를 네트워크 과부하 없이 중앙 서버 및 클라우드로 안전하게 전송하는 핵심 통신 제어 기술입니다.',
  },
]

export default function AboutPage() {
  return (
    <main className="page-content container">
      <div className="section-head center">
        <span className="section-tag">ABOUT US</span>
        <h2 className="main-title">회사 소개</h2>
      </div>

      <TabMenu tabs={tabs} defaultTab="tab-1">
        {(active) => (
          <>
            {/* ── Tab 1: CEO 인사말 ── */}
            <div className={`tab-content${active === 'tab-1' ? ' active' : ''}`}>
              <div className="ceo-message">
                <h3>"기계의 언어를 이해하고,<br />제조의 미래를 예측합니다."</h3>
                <p>안녕하십니까, 주식회사 씨엠 방문을 환영합니다.</p>
                <p>오늘날의 제조 현장에서 '무중단 생산'과 '완벽한 품질'은 기업의 생존과 직결된 핵심 경쟁력입니다. 그러나 아무리 훌륭한 설비라도 예기치 못한 고장은 발생하기 마련이며, 이는 곧 막대한 시간적, 금전적 손실로 이어집니다.</p>
                <p>주식회사 씨엠은 이러한 산업 현장의 본질적인 고민에서 출발했습니다. 우리는 기계가 작동하며 내뿜는 미세한 진동, 전류, 전압의 변화를 단순한 노이즈가 아닌 <strong>'기계가 보내는 구조 신호(언어)'</strong>로 바라보았습니다.</p>
                <p>당사는 독자적인 고속 신호 처리 하드웨어와 실시간 AI 분석 소프트웨어를 결합하여, 과거의 '고장 후 수리(Reactive)'나 '단순 정기 점검(Preventive)'에 머물렀던 유지보수의 패러다임을 <strong>'상태 기반 예지 보전(Predictive Maintenance)'</strong>으로 혁신하고 있습니다.</p>
                <p>주식회사 씨엠은 끊임없는 기술 개발을 통해 고객사의 설비가 스스로 건강 상태를 진단하고 불량을 사전에 차단하는 진정한 스마트 팩토리를 완성하는 데 앞장서겠습니다. 여러분의 가장 든든한 AI 기술 파트너가 될 것을 약속드립니다. 감사합니다.</p>
                <div style={{ textAlign: 'right', marginTop: '40px', fontSize: '1.2rem', color: '#111' }}>
                  주식회사 씨엠 대표이사 <strong>최 철 훈</strong>
                </div>
              </div>
            </div>

            {/* ── Tab 2: 핵심 경쟁력 ── */}
            <div className={`tab-content${active === 'tab-2' ? ' active' : ''}`}>
              <div style={{ textAlign: 'center', maxWidth: '900px', margin: '0 auto 60px' }}>
                <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#111', marginBottom: '20px' }}>산업용 AI 신호 분석의 혁신 리더</h2>
                <p style={{ fontSize: '1.15rem', color: '#555', lineHeight: 1.7, wordBreak: 'keep-all' }}>
                  주식회사 씨엠은 생산 현장의 기계에서 발생하는 다양한 비정형 신호를 고도화된 인공지능(AI) 기술로 분석하여 제조 현장의 패러다임을 혁신하는 <strong>산업용 AI 솔루션 전문 기업</strong>입니다.
                </p>
              </div>
              <h3 className="sub-title">💡 핵심 경쟁력 (Core Competence)</h3>
              <div className="grid-3">
                {[
                  { icon: '📡', title: '독보적인 비정형 신호 처리 기술', desc: '제조 현장의 복잡한 비정형 데이터(소음, 미세 진동 등)를 정밀하게 수집합니다. 최대 200kHz의 고속 샘플링을 지원하는 자체 개발 측정 모듈을 통해 찰나의 미세한 이상 징후도 놓치지 않고 포착합니다.' },
                  { icon: '🧠', title: '실시간 AI 이상 감지 알고리즘', desc: 'Auto-Trigger 기반으로 수집된 신호를 AI가 즉각 분석합니다. 설비 가동 후 단 1시간 이내에 정상 패턴을 학습하며, 실시간 유입 데이터를 바탕으로 불량 및 고장 징후를 빠르고 정확하게 판별해 냅니다.' },
                  { icon: '📊', title: '직관적인 모니터링 및 이력 관리', desc: '실시간 측정 신호 뷰와 분석 히스토리를 직관적인 UI로 제공합니다. 이상 발생 시 즉각적인 알람은 물론, 데일리 리포트를 자동 생성하여 체계적인 원인 추적과 데이터 자산화를 지원합니다.' },
                ].map((item) => (
                  <div key={item.title} className="white-card feature-card" style={{ textAlign: 'center', padding: '40px 30px' }}>
                    <span style={{ fontSize: '3rem', marginBottom: '20px', display: 'block' }}>{item.icon}</span>
                    <h4 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#111', marginBottom: '15px', wordBreak: 'keep-all' }}>{item.title}</h4>
                    <p style={{ fontSize: '1rem', color: '#666', lineHeight: 1.6, wordBreak: 'keep-all' }}>{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* ── Tab 3: 적용 분야 및 가치 ── */}
            <div className={`tab-content${active === 'tab-3' ? ' active' : ''}`}>
              <h3 className="sub-title">🏭 주요 적용 분야 (Business Areas)</h3>
              <p style={{ textAlign: 'center', color: '#666', fontSize: '1.1rem', marginBottom: '30px' }}>정밀한 품질 관리와 무중단 설비 운영이 필수적인 첨단 제조 산업에 최적화된 맞춤형 솔루션을 제공합니다.</p>
              <div className="grid-2">
                <div className="area-card">
                  <h4>자동차 및 중공업·조선 분야<br /><span style={{ fontSize: '1.1rem', color: '#666', fontWeight: 500 }}>(용접 품질 검사)</span></h4>
                  <p style={{ fontSize: '1.05rem', color: '#555', lineHeight: 1.6, wordBreak: 'keep-all' }}>CO2, MIG, TIG 등 아크 용접과 초음파 용접 공정에서 발생하는 기공(Porosity), 균열(Crack), 용입 불량 등을 실시간으로 검출하여, 모터, 시트 등 핵심 부품의 불량품 유출을 원천적으로 차단합니다.</p>
                </div>
                <div className="area-card">
                  <h4>2차 전지 및 첨단 제조 분야<br /><span style={{ fontSize: '1.1rem', color: '#666', fontWeight: 500 }}>(설비 예지 보전)</span></h4>
                  <p style={{ fontSize: '1.05rem', color: '#555', lineHeight: 1.6, wordBreak: 'keep-all' }}>원통형 배터리 이송 설비 등 핵심 제조 라인의 진동 신호를 실시간 채널별로 분석합니다. 베어링 마모나 모터 이상 등으로 인한 기계 시스템의 고장을 미리 예측하여, 예기치 않은 공장 가동 중단(Downtime)을 방지합니다.</p>
                </div>
              </div>
              <h3 className="sub-title" style={{ marginTop: '80px' }}>🎯 고객 가치 (Customer Value)</h3>
              <div className="grid-3">
                {[
                  { title: '01. 품질 비용 절감', desc: '실시간 불량 검출을 통한 불량률 최소화 및 생산 수율 극대화' },
                  { title: '02. 유지보수 혁신', desc: '고장 예측을 통한 다운타임 최소화 및 수리 비용(Cost to Repair) 대폭 절감' },
                  { title: '03. 스마트 팩토리 구현', desc: '실시간 데이터 기반의 공정 가시성 확보 및 선제적 대응 체계 구축' },
                ].map((v) => (
                  <div key={v.title} className="white-card feature-card" style={{ padding: '30px' }}>
                    <h4 style={{ color: 'var(--accent)', fontSize: '1.4rem', marginBottom: '12px' }}>{v.title}</h4>
                    <p style={{ fontSize: '1rem', color: '#666', lineHeight: 1.6 }}>{v.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* ── Tab 4: 회사 연혁 ── */}
            <div className={`tab-content${active === 'tab-4' ? ' active' : ''}`}>
              <div style={{ textAlign: 'center', maxWidth: '900px', margin: '0 auto 40px' }}>
                <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#111', marginBottom: '20px' }}>
                  끊임없는 연구 개발과 혁신으로<br />산업용 AI의 표준을 만들어갑니다.
                </h2>
                <p style={{ fontSize: '1.15rem', color: '#555', lineHeight: 1.7, wordBreak: 'keep-all' }}>
                  주식회사 씨엠은 설립 이래 제조 현장의 목소리에 귀 기울이며,<br />
                  탄탄한 기술력을 바탕으로 매년 폭발적인 성장을 거듭해 왔습니다.
                </p>
              </div>
              <div className="history-timeline">
                {history.map((h) => (
                  <div key={h.year} className="history-item">
                    <div className="history-year">{h.year}</div>
                    <ul className="history-list">
                      {h.items.map((item, i) => <li key={i}>{item}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* ── Tab 5: 인증 및 보유 기술 ── */}
            <div className={`tab-content${active === 'tab-5' ? ' active' : ''}`}>
              <div style={{ textAlign: 'center', maxWidth: '900px', margin: '0 auto 50px' }}>
                <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#111', marginBottom: '20px' }}>
                  엄격한 글로벌 표준을 충족하는 신뢰성,<br />독보적인 기술 특허로 경쟁력을 입증합니다.
                </h2>
                <p style={{ fontSize: '1.15rem', color: '#555', lineHeight: 1.7, wordBreak: 'keep-all' }}>
                  주식회사 씨엠은 하드웨어의 안전성과 소프트웨어의 혁신성을 모두 보장하기 위해 다수의 공신력 있는 인증과 기술 특허를 보유하고 있습니다.
                </p>
              </div>
              <h3 className="sub-title-left">01. 주요 인증 현황 (Certifications)</h3>
              <p style={{ color: '#666', marginBottom: '20px', fontSize: '1.05rem' }}>현장 적용을 위한 하드웨어 안전 인증부터 기업 기술력 인증까지 완벽하게 갖추었습니다.</p>
              <div className="cert-grid">
                {certs.map((c) => (
                  <div key={c.title} className="cert-box">
                    <h5>{c.title}</h5>
                    <p>{c.desc}</p>
                  </div>
                ))}
              </div>
              <h3 className="sub-title-left" style={{ marginTop: '60px' }}>02. 핵심 보유 기술 및 지식재산권 (Patents &amp; Tech)</h3>
              <p style={{ color: '#666', marginBottom: '20px', fontSize: '1.05rem' }}>단순한 데이터 수집을 넘어, 의미 있는 정보를 추출하는 독자적인 지식재산권을 구축하고 있습니다.</p>
              <div className="patent-list">
                {patents.map((p) => (
                  <div key={p.tag} className="patent-item">
                    <span className="patent-tag">{p.tag}</span>
                    <h5>{p.title}</h5>
                    <p>{p.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </TabMenu>
    </main>
  )
}
