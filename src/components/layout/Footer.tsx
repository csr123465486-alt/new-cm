import Link from 'next/link';
import { COMPANY } from '@/data/company';

export default function Footer() {
  return (
    <footer
      style={{
        padding: '40px 0',
        borderTop: '1px solid #e0e0e0',
        textAlign: 'center',
        background: '#fff',
        width: '100%',
      }}
    >
      <div style={{ maxWidth: 1300, margin: '0 auto', padding: '0 5%' }}>
        <p style={{ color: '#888', fontSize: '0.9rem' }}>
          &copy; {COMPANY.copyright}{' '}
          <Link href="/contents?tab=contact" style={{ color: '#ccc', marginLeft: 10, fontSize: '0.85rem' }}>
            문의하기
          </Link>
        </p>
      </div>
    </footer>
  );
}
