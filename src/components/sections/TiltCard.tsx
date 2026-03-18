'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRef } from 'react'

interface TiltCardProps {
  title: string
  description: string
  image: string
  href?: string
}

export default function TiltCard({ title, description, image, href }: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.innerWidth <= 768) return
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const cx = rect.width / 2
    const cy = rect.height / 2
    const rx = ((y - cy) / cy) * -8
    const ry = ((x - cx) / cx) * 8
    card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.02,1.02,1.02)`
    card.style.transition = 'transform 0.1s ease-out, box-shadow 0.3s ease'
  }
  const handleMouseLeave = () => {
    const card = cardRef.current
    if (!card) return
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)'
    card.style.transition = 'transform 0.5s ease, box-shadow 0.3s ease'
  }

  const inner = (
    <div
      ref={cardRef}
      className="image-card"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="image-wrap">
        <Image src={image} alt={title} width={400} height={240} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>
      <div className="image-card-body">
        <h4>{title}</h4>
        <p>{description}</p>
      </div>
    </div>
  )

  return href ? <Link href={href} style={{ textDecoration: 'none', color: 'inherit' }}>{inner}</Link> : inner
}
