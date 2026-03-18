'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { COMPANY } from '@/data/company';

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.play().catch(() => {
      const play = () => { video.play(); };
      document.body.addEventListener('touchstart', play, { once: true, passive: true });
      document.body.addEventListener('click', play, { once: true, passive: true });
    });
  }, []);

  return (
    <section className="hero-section">
      <div className="hero-media" style={{ backgroundColor: '#000' }}>
        <video
          ref={videoRef}
          src="/video/0313.mp4"
          autoPlay
          loop
          muted
          playsInline
          disablePictureInPicture
          style={{ pointerEvents: 'none' }}
        />
      </div>
      <div className="hero-overlay" />
      <div
        className="hero-content"
        style={{ maxWidth: 1300, margin: '0 auto', padding: '0 5%', width: '100%' }}
      >
        <Link href="/about" style={{ display: 'block', marginBottom: 20 }}>
          <Image
            src={COMPANY.gifLogoUrl}
            alt="CM Main Logo"
            width={280}
            height={280}
            priority
            unoptimized
            style={{
              maxWidth: 280,
              width: '100%',
              height: 'auto',
              filter: 'drop-shadow(0 0 20px rgba(255,255,255,0.5))',
              borderRadius: 10,
            }}
          />
        </Link>
        <div>
          <h2
            style={{
              fontSize: 'clamp(1.6rem, 4vw, 2.8rem)',
              fontWeight: 800,
              marginBottom: 15,
              color: '#fff',
              textShadow: '0 4px 15px rgba(0,0,0,0.8)',
            }}
          >
            기계시스템의 고장 진단
          </h2>
          <p
            style={{
              fontSize: 'clamp(0.95rem, 2vw, 1.25rem)',
              color: '#fff',
              textShadow: '0 2px 5px rgba(0,0,0,0.8)',
              lineHeight: 1.6,
            }}
          >
            기계시스템의 유지보수는 고장 대응형에서 고장 예측형으로,
            <br />
            예방 조치에서 예지 보전으로 발전하고 있습니다.
          </p>
        </div>
      </div>
    </section>
  );
}
