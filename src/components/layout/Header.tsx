'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { COMPANY, NAV_ITEMS } from '@/data/company';

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        width: '100%',
        zIndex: 10000,
        background: 'rgba(255,255,255,0.95)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid #e0e0e0',
        padding: '15px 0',
        boxShadow: scrolled ? '0 2px 10px rgba(0,0,0,0.08)' : '0 2px 10px rgba(0,0,0,0.05)',
        transition: 'box-shadow 0.3s',
      }}
    >
      <div
        className="container"
        style={{
          maxWidth: 1300,
          margin: '0 auto',
          padding: '0 5%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        {/* Logo */}
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 15 }}>
          <Image
            src={COMPANY.logoUrl}
            alt={`${COMPANY.name} 로고`}
            width={120}
            height={35}
            style={{ height: 35, width: 'auto' }}
            priority
          />
          <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.2 }}>
            <strong style={{ fontSize: '1.1rem', fontWeight: 700, letterSpacing: 1, color: '#111' }}>
              {COMPANY.name}
            </strong>
            <em style={{ fontSize: '0.75rem', fontStyle: 'normal', color: '#666' }}>
              {COMPANY.nameEn}
            </em>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav style={{ display: 'flex', gap: 30, alignItems: 'center' }} className="desktop-nav">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              style={{
                fontSize: '1rem',
                fontWeight: 600,
                color: pathname.startsWith(item.href) ? 'var(--accent)' : '#333',
                transition: 'color 0.3s',
                padding: '10px 0',
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="메뉴 열기"
          style={{
            display: 'none',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: 4,
          }}
          className="mobile-toggle"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <nav
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            width: '100%',
            background: '#fff',
            borderTop: '1px solid #eee',
            boxShadow: '0 10px 20px rgba(0,0,0,0.1)',
            zIndex: 9999,
          }}
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              style={{
                display: 'block',
                padding: '15px 5%',
                fontSize: '1.1rem',
                fontWeight: 600,
                color: pathname.startsWith(item.href) ? 'var(--accent)' : '#333',
                borderBottom: '1px solid #f9f9f9',
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-toggle { display: flex !important; }
        }
      `}</style>
    </header>
  );
}
