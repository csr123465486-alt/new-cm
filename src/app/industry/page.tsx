import type { Metadata } from 'next'
import Image from 'next/image'
import { createMetadata } from '@/lib/metadata'
import TabMenu from '@/components/ui/TabMenu'

export const metadata: Metadata = createMetadata({
  title: '적용산업',
  description: 'CM AI 솔루션의 자동차, 중공업·조선, 2차전지 산업 적용 사례 및 솔루션 상세.',
  path: '/industry',
})

const tabs = [
  { id: 'tab-0', label: '전체 개요' },
  { id: 'tab-1', label: '자동차 산업' },
  { id: 'tab-2', label: '중공업·조선 산업' },
  { id: 'tab-3', label: '2차 전지 산업' },
]

export default function IndustryPage() {
  return (
    <main className="page-content container">
      <div className="section-head center">
        <span className="section-tag">INDUSTRIES</span>
        <h2 className="main-title">적용 산업</h2>
      </div>

      <TabMenu tabs={tabs} defaultTab="tab-0">
        {(active) => (
          <>
            {/* ── Tab 0: 전체 개요 ── */}
            <div className={`tab-content${active === 'tab-0' ? ' active' : ''}`}>
              <div className="intro-quote">
                <h3>"정밀함이 생명인 제조 현장,<br />씨엠이 완벽하게 지켜냅니다."</h3>
                <p>주식회사 씨엠의 AI 예지보전 솔루션은 자동차, 중공업·조선, 2차전지 등 대한민국 핵심 제조 산업에 최적화된 맞춤형 솔루션을 제공합니다. 각 산업의 고유한 공정 환경과 품질 기준을 깊이 이해하고 현장에서 바로 적용 가능한 솔루션을 설계합니다.</p>
              </div>
              <div className="grid-3">
                {[
                  { title: '자동차 산업', image: 'https://i.imgur.com/ME4TZhs.jpeg', desc: '차체 용접 불량 검출 및 모터·구동계 예지보전으로 완성차 품질 완성', tag: 'tab-1' },
                  { title: '중공업·조선 산업', image: 'https://i.imgur.com/LT8vVlh.jpeg', desc: '대형 구조물 아크 용접 심층 결함 탐지 및 핵심 설비 이상 조기 감지', tag: 'tab-2' },
                  { title: '2차 전지 산업', image: 'https://i.imgur.com/IQiK4Qs.jpeg', desc: '배터리 초정밀 용접 검사 및 이송 설비 예지보전으로 생산 라인 안정화', tag: 'tab-3' },
                ].map((item) => (
                  <div key={item.title} className="white-card" style={{ padding: 0, overflow: 'hidden', borderRadius: '15px' }}>
                    <div style={{ height: '200px', overflow: 'hidden' }}>
                      <Image src={item.image} alt={item.title} width={400} height={200} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <div style={{ padding: '25px' }}>
                      <h4 style={{ color: '#111', fontSize: '1.3rem', fontWeight: 800, marginBottom: '12px' }}>{item.title}</h4>
                      <p style={{ color: '#666', fontSize: '0.95rem', lineHeight: 1.6 }}>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ── Tab 1: 자동차 ── */}
            <div className={`tab-content${active === 'tab-1' ? ' active' : ''}`}>
              <div className="split-grid">
                <div>
                  <span className="section-tag">AUTOMOTIVE</span>
                  <h2 className="main-title">자동차 산업</h2>
                  <div className="intro-quote" style={{ marginTop: '20px' }}>
                    <h3>"한 대의 불량차도 허용할 수 없는<br />자동차 산업의 완벽한 파트너."</h3>
                    <p>자동차 제조 공정에서 용접 불량 및 구동계 이상은 치명적인 안전 문제로 직결됩니다. CM 솔루션은 용접 순간부터 설비 이상 징후까지 모든 신호를 실시간으로 감지합니다.</p>
                  </div>
                </div>
                <div className="rounded-img-wrap">
                  <Image src="https://i.imgur.com/ME4TZhs.jpeg" alt="자동차 산업" width={800} height={600} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              </div>
              <h3 className="sub-title-left">주요 적용 솔루션</h3>
              <div className="grid-2">
                {[
                  { title: '차체 용접 불량 실시간 검출', desc: 'CO2·MIG·TIG 아크 용접 공정에서 발생하는 기공(Porosity), 균열(Crack), 스패터(Spatter) 등 미세 용접 불량을 전류 및 전압 신호 분석을 통해 용접 순간 즉각 검출합니다. 불량품이 다음 공정으로 넘어가는 것을 원천 차단합니다.' },
                  { title: '모터 및 구동계 예지보전', desc: '차체 조립 로봇, 이송 컨베이어, 서보 모터 등 핵심 구동 설비의 진동 및 전류 신호를 실시간으로 분석합니다. 베어링 마모, 축 정렬 불량, 모터 권선 이상 등을 사전에 감지하여 예기치 않은 라인 스탑(Line Stop)을 방지합니다.' },
                ].map((s) => (
                  <div key={s.title} className="info-card">
                    <h4 style={{ color: 'var(--accent)', fontSize: '1.3rem', marginBottom: '12px' }}>{s.title}</h4>
                    <p style={{ color: '#555', lineHeight: 1.7, wordBreak: 'keep-all' }}>{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* ── Tab 2: 중공업·조선 ── */}
            <div className={`tab-content${active === 'tab-2' ? ' active' : ''}`}>
              <div className="split-grid">
                <div>
                  <span className="section-tag">HEAVY INDUSTRY</span>
                  <h2 className="main-title">중공업·조선 산업</h2>
                  <div className="intro-quote" style={{ marginTop: '20px' }}>
                    <h3>"수백 톤 구조물의 용접 결함,<br />신호로 먼저 잡아냅니다."</h3>
                    <p>대형 구조물의 용접 결함은 발견 후 보수가 극도로 어렵고 비용이 막대합니다. CM 솔루션은 용접 진행 중 실시간으로 결함 신호를 분석하여 사전에 대응합니다.</p>
                  </div>
                </div>
                <div className="rounded-img-wrap">
                  <Image src="https://i.imgur.com/LT8vVlh.jpeg" alt="중공업 산업" width={800} height={600} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              </div>
              <h3 className="sub-title-left">주요 적용 솔루션</h3>
              <div className="grid-2">
                {[
                  { title: '대형 구조물 아크 용접 결함 탐지', desc: '선박 블록, 압력용기, 철골 구조물 등 대형 용접 구조물 제작 시 발생하는 심층 결함(내부 기공, 용합 불량, 균열)을 아크 신호 분석을 통해 비파괴 방식으로 실시간 탐지합니다. 완공 후 재작업 비용을 획기적으로 절감합니다.' },
                  { title: '핵심 생산 설비 이상 조기 감지', desc: '크레인, 대형 펌프, 압연기 등 중공업 핵심 설비의 진동·전류 신호를 24시간 모니터링합니다. 설비 이상의 초기 징후를 감지하여 계획된 유지보수로 전환함으로써 예기치 않은 설비 고장으로 인한 대규모 생산 차질을 예방합니다.' },
                ].map((s) => (
                  <div key={s.title} className="info-card">
                    <h4 style={{ color: 'var(--accent)', fontSize: '1.3rem', marginBottom: '12px' }}>{s.title}</h4>
                    <p style={{ color: '#555', lineHeight: 1.7, wordBreak: 'keep-all' }}>{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* ── Tab 3: 2차전지 ── */}
            <div className={`tab-content${active === 'tab-3' ? ' active' : ''}`}>
              <div className="split-grid">
                <div>
                  <span className="section-tag">SECONDARY BATTERY</span>
                  <h2 className="main-title">2차 전지 산업</h2>
                  <div className="intro-quote" style={{ marginTop: '20px' }}>
                    <h3>"배터리 한 셀의 불량이<br />전체 팩의 안전을 위협합니다."</h3>
                    <p>2차전지 제조에서 용접 불량과 설비 다운타임은 곧 대규모 손실로 이어집니다. CM의 초정밀 신호 분석이 배터리 생산의 완전한 안전을 보장합니다.</p>
                  </div>
                </div>
                <div className="rounded-img-wrap">
                  <Image src="https://i.imgur.com/IQiK4Qs.jpeg" alt="2차전지 산업" width={800} height={600} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              </div>
              <h3 className="sub-title-left">주요 적용 솔루션</h3>
              <div className="grid-2">
                {[
                  { title: '배터리 초정밀 용접 품질 검사', desc: '원통형·각형·파우치형 배터리 캡 어셈블리 용접, 탭 용접 등 초정밀 용접 공정에서 발생하는 미세 결함을 레이저 용접 신호 분석을 통해 실시간으로 검출합니다. 불량 셀이 모듈 및 팩으로 조립되는 것을 원천 차단하여 배터리 안전성과 수율을 동시에 극대화합니다.' },
                  { title: '이송 설비 예지보전으로 라인 안정화', desc: '배터리 제조 핵심 공정인 노칭(Notching), 권취(Winding), 이송 설비의 진동 신호를 실시간 채널별로 분석합니다. 스핀들 베어링 마모, 텐션 롤러 불균형 등 초기 이상 징후를 감지하여 예기치 않은 설비 다운타임 없이 계획 정비(PM)로 전환할 수 있도록 지원합니다.' },
                ].map((s) => (
                  <div key={s.title} className="info-card">
                    <h4 style={{ color: 'var(--accent)', fontSize: '1.3rem', marginBottom: '12px' }}>{s.title}</h4>
                    <p style={{ color: '#555', lineHeight: 1.7, wordBreak: 'keep-all' }}>{s.desc}</p>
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
