const partners = [
  'HYUNDAI', 'KIA', 'HD HYUNDAI', 'HANWHA OCEAN',
  'SAMSUNG SDI', 'LG ENERGY SOLUTION', 'SK ON', 'POSCO FUTURE M',
]

export default function MarqueeSection() {
  // 무한 루프를 위해 2배 복제
  const doubled = [...partners, ...partners]

  return (
    <section className="industry-logo-marquee">
      <div className="container">
        <div className="logo-marquee">
          <div className="logo-track">
            {doubled.map((name, i) => (
              <div key={i} className="logo-item">{name}</div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
