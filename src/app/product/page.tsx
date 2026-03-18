import type { Metadata } from 'next'
import Image from 'next/image'
import { createMetadata } from '@/lib/metadata'
import TabMenu from '@/components/ui/TabMenu'

export const metadata: Metadata = createMetadata({
  title: '제품소개',
  description: 'CM AI 통합 솔루션. 하드웨어(H/W) 데이터 수집 모듈부터 소프트웨어(S/W) 스마트팩토리 운영 플랫폼까지 완벽한 수직 계열화.',
  path: '/product',
})

const tabs = [
  { id: 'tab-1', label: '솔루션 총괄' },
  { id: 'tab-2', label: '하드웨어 (H/W)' },
  { id: 'tab-3', label: '소프트웨어 (S/W)' },
]

const flowSteps = [
  { icon: '🏭', label: '산업 설비' },
  { icon: '📡', label: '센서 데이터 수집' },
  { icon: '⚡', label: 'DAQ 모듈\n고속 샘플링' },
  { icon: '🧠', label: 'AI 신호 분석' },
  { icon: '🔍', label: '이상 탐지' },
  { icon: '🩺', label: '설비 상태 진단' },
  { icon: '🖥️', label: '스마트 공장 운영' },
]

const archItems = [
  { step: '1️⃣ Sensor Layer', desc: '산업 설비에 설치된 센서가 진동, 전류, 온도, 회전 등 다양한 데이터를 실시간으로 수집합니다.' },
  { step: '2️⃣ Edge Data Acquisition', desc: '자체 개발한 DAQ 모듈이 고속 샘플링, 하드웨어 노이즈 제거, 데이터 전처리를 현장(Edge)에서 즉각 수행합니다.' },
  { step: '3️⃣ AI Signal Analysis', desc: '수집된 정밀 데이터를 바탕으로 AI 알고리즘이 패턴 분석, 이상 탐지, 고장 예측을 수행합니다.' },
  { step: '4️⃣ Factory Operation Platform', desc: '운영 시스템을 통해 실시간 알람, 데일리 리포트, 공정 관리 대시보드를 관리자에게 제공합니다.' },
]

const hwSensors = [
  { title: '가속도 센서 (진동)', desc: '베어링 마모, 구동축 이상 정밀 감지' },
  { title: '전류/전압 센서', desc: '아크 용접 전압 강하, 과부하 모니터링' },
  { title: '음향/온도 센서', desc: '비정상 소음 및 과열 징후 통합 감지' },
]

export default function ProductPage() {
  return (
    <main className="page-content container">
      <div className="section-head center">
        <span className="section-tag">PRODUCTS &amp; SOLUTIONS</span>
        <h2 className="main-title">AI 통합 솔루션</h2>
      </div>

      <TabMenu tabs={tabs} defaultTab="tab-1">
        {(active) => (
          <>
            {/* ── Tab 1: 솔루션 총괄 ── */}
            <div className={`tab-content${active === 'tab-1' ? ' active' : ''}`}>
              <div className="intro-quote">
                <h3>"하드웨어의 정밀함과 소프트웨어의 통찰력이 만나,<br />제조 현장의 무결점을 완성합니다."</h3>
                <p>주식회사 씨엠의 AI 스마트 제조 솔루션은 파편화된 기술을 억지로 조합한 것이 아닙니다. 데이터 수집(H/W)부터 분석, 운영 및 제어(S/W)까지 <strong>완전히 통합된 산업 AI 플랫폼</strong>을 제공하여 타사 대비 압도적인 처리 속도와 분석 정확도를 자랑합니다.</p>
              </div>

              <h3 className="sub-title-left">🔄 CM 기술 적용 흐름 (Data Pipeline)</h3>
              <p style={{ color: '#666', marginBottom: '20px', fontSize: '1.05rem' }}>설비 데이터가 수집되어 공장 운영으로 직결되는 완벽한 7단계 파이프라인입니다.</p>

              <div className="tech-flow-container">
                {flowSteps.map((s, i) => (
                  <>
                    <div key={s.label} className="flow-step">
                      <span className="flow-icon">{s.icon}</span>
                      <h5 style={{ whiteSpace: 'pre-line' }}>{s.label}</h5>
                    </div>
                    {i < flowSteps.length - 1 && (
                      <div key={`arrow-${i}`} className="flow-arrow">➔</div>
                    )}
                  </>
                ))}
              </div>

              <h3 className="sub-title-left" style={{ marginTop: '60px' }}>🏗️ AI 스마트 팩토리 아키텍처 (Architecture)</h3>
              <div className="split-grid">
                <div>
                  <ul className="arch-list">
                    {archItems.map((a) => (
                      <li key={a.step}>
                        <strong>{a.step}</strong>
                        <p>{a.desc}</p>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-img-wrap">
                  <Image
                    src="https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=800&q=80"
                    alt="Industrial AI Architecture Diagram"
                    width={800} height={600}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
              </div>
            </div>

            {/* ── Tab 2: H/W ── */}
            <div className={`tab-content${active === 'tab-2' ? ' active' : ''}`}>
              <div className="intro-quote">
                <h3>"가장 가혹한 산업 현장에서도<br />왜곡 없는 순수한 데이터를 추출합니다."</h3>
                <p>AI 분석의 정확도는 결국 입력되는 데이터의 품질에 좌우됩니다. CM의 하드웨어 라인업은 극심한 노이즈 속에서도 기계 본연의 신호를 정밀하게 획득할 수 있도록 <strong>현장 맞춤형 산업 장비</strong>로 특화 설계되었습니다.</p>
              </div>

              <h3 className="sub-title-left">01. 산업 환경 완벽 대응 설계</h3>
              <div className="split-grid" style={{ alignItems: 'stretch', marginBottom: '60px' }}>
                <div className="info-card" style={{ marginBottom: 0 }}>
                  <p style={{ fontSize: '1.1rem', color: '#444', marginBottom: '20px' }}>CM의 하드웨어는 온화한 일반 실험실 장비가 아닙니다. 극한의 제조 현장에서 완벽하게 버티는 진정한 산업 장비입니다.</p>
                  <ul className="card-list" style={{ fontSize: '1.05rem' }}>
                    <li><strong>고온 환경 대응:</strong> 설비 자체의 발열에도 성능 저하 없는 방열 설계</li>
                    <li><strong>강한 전자기 노이즈 차폐:</strong> 용접 및 대형 모터 등 EMI 쉴딩 완벽 적용</li>
                    <li><strong>먼지 및 분진 대응:</strong> 쇳가루나 절삭유가 날리는 현장을 위한 방진/방수 처리</li>
                    <li><strong>24시간 연속 운용:</strong> 멈추지 않는 공장 라인을 위한 내구성과 안정성 확보</li>
                  </ul>
                </div>
                <div className="rounded-img-wrap" style={{ marginBottom: 0 }}>
                  <Image
                    src="https://images.unsplash.com/photo-1581092335397-9583eb92d232?auto=format&fit=crop&w=800&q=80"
                    alt="Industrial vibration sensor mounted on motor"
                    width={800} height={600}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
              </div>

              <h3 className="sub-title-left">02. 확장 가능한 다차원 센서 구조</h3>
              <p style={{ marginBottom: '20px', fontSize: '1.1rem', color: '#555' }}>단일 센서의 한계를 넘어, 다양한 센서를 통합 연결하여 설비를 다각도로 분석합니다.</p>
              <div className="grid-3">
                {hwSensors.map((s) => (
                  <div key={s.title} className="white-card" style={{ padding: '25px 20px', textAlign: 'center' }}>
                    <h4 style={{ color: '#111', marginBottom: '10px' }}>{s.title}</h4>
                    <p>{s.desc}</p>
                  </div>
                ))}
              </div>

              <h3 className="sub-title-left" style={{ marginTop: '40px' }}>03. 기존 생산 설비와의 호환성</h3>
              <div className="info-card">
                <p style={{ fontSize: '1.1rem', marginBottom: '15px' }}>기존 라인을 멈추거나 시스템을 전면 교체할 필요가 없습니다. CM DAQ 시스템은 유연하게 연동됩니다.</p>
                <ul className="card-list" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '15px' }}>
                  <li><strong>PLC 연동:</strong> 인터록 제어 및 실시간 통신 지원</li>
                  <li><strong>산업용 네트워크:</strong> 공장 내 통신 프로토콜 완벽 호환</li>
                  <li><strong>기존 센서 재활용:</strong> 이미 설치된 센서 데이터 통합 수집</li>
                </ul>
              </div>
            </div>

            {/* ── Tab 3: S/W ── */}
            <div className={`tab-content${active === 'tab-3' ? ' active' : ''}`}>
              <div className="img-banner">
                <Image
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80"
                  alt="Smart Factory Analytics Dashboard UI"
                  width={1200} height={350}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div className="intro-quote" style={{ marginTop: '-20px' }}>
                <h3>"데이터를 넘어 운영의 해답을 제시하는<br />스마트 공장 운영 플랫폼."</h3>
                <p>CM 소프트웨어는 단순한 데이터 분석 툴이 아닙니다. AI 기반의 통찰력을 시각화하여, 현장 관리자가 전체 공정을 손쉽게 관리할 수 있도록 돕는 <strong>통합 산업 AI 플랫폼</strong>입니다.</p>
              </div>

              <h3 className="sub-title-left">01. 스마트 공장 운영 플랫폼 (Operation Dashboard)</h3>
              <div className="grid-2">
                <div className="info-card">
                  <h4 style={{ color: 'var(--accent)', fontSize: '1.4rem', marginBottom: '12px' }}>실시간 설비 모니터링</h4>
                  <p>운영자는 직관적인 다크/라이트 톤의 대시보드를 통해 <strong>현재 설비의 가동 상태, 채널별 진동 파형, 이상 알람</strong>을 딜레이 없이 실시간으로 한눈에 파악할 수 있습니다.</p>
                </div>
                <div className="info-card">
                  <h4 style={{ color: 'var(--accent)', fontSize: '1.4rem', marginBottom: '12px' }}>스마트 리포트 시스템</h4>
                  <p>별도의 수작업 없이 시스템이 자동으로 <strong>설비 상태 종합 보고서, 이상 발생 및 조치 기록, 정기 유지보수 리포트</strong>를 매일 생성하여 관리 업무를 대폭 단축시킵니다.</p>
                </div>
              </div>

              <h3 className="sub-title-left" style={{ marginTop: '60px' }}>02. 독보적인 AI 신호 분석 및 예방</h3>
              <div className="grid-2">
                <div className="info-card">
                  <h4 style={{ color: 'var(--accent)', fontSize: '1.4rem', marginBottom: '12px' }}>정밀한 AI 이상 탐지</h4>
                  <p>AI 알고리즘이 1시간 만에 정상 패턴을 딥러닝으로 학습합니다. 이후 유입되는 데이터에서 <strong>진동 패턴의 미세한 튀는 현상, 이상 주파수 대역 증가, 장비 부하 변화</strong>를 포착하여 불량과 고장을 조기에 탐지해 냅니다.</p>
                </div>
                <div className="info-card">
                  <h4 style={{ color: 'var(--accent)', fontSize: '1.4rem', marginBottom: '12px' }}>예지 보전 관리 (Predictive Maintenance)</h4>
                  <p>단순히 고장 났을 때 알람을 울리는 것이 아닙니다. AI 분석 결과를 기반으로 <strong>부품의 잔여 수명과 교체 시기 예측, 최적의 유지보수(P/M) 일정 관리</strong>를 제안하여 다운타임 제로(0)를 실현합니다.</p>
                </div>
              </div>
            </div>
          </>
        )}
      </TabMenu>
    </main>
  )
}
