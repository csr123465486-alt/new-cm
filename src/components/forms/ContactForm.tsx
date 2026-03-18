'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { contactSchema, type ContactSchema } from '@/lib/validators'

const INQUIRY_OPTIONS = [
  '솔루션 도입 문의',
  '기술 데모(PoC) 요청',
  '파트너십 제안',
  '기타 문의',
]

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [serverMsg, setServerMsg] = useState('')

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactSchema>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactSchema) => {
    setStatus('loading')
    setServerMsg('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const json = await res.json()
      if (res.ok && json.success) {
        setStatus('success')
        reset()
      } else {
        setStatus('error')
        setServerMsg(json.message || '오류가 발생했습니다. 다시 시도해주세요.')
      }
    } catch {
      setStatus('error')
      setServerMsg('네트워크 오류가 발생했습니다. 잠시 후 다시 시도해주세요.')
    }
  }

  if (status === 'success') {
    return (
      <div className="contact-form-wrap" style={{ textAlign: 'center', padding: '60px' }}>
        <div style={{ fontSize: '4rem', marginBottom: '20px' }}>✅</div>
        <h3 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#111', marginBottom: '15px' }}>
          문의가 성공적으로 접수되었습니다!
        </h3>
        <p style={{ color: '#666', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '30px' }}>
          담당자가 영업일 기준 1~2일 이내 회신드리겠습니다.<br />
          <strong>cm2407@naver.com</strong>으로 확인 메일이 발송됩니다.
        </p>
        <button
          onClick={() => setStatus('idle')}
          style={{
            padding: '12px 30px', background: 'var(--accent)', color: '#fff',
            border: 'none', borderRadius: '30px', fontWeight: 700, fontSize: '1rem', cursor: 'pointer',
          }}
        >
          새 문의 작성하기
        </button>
      </div>
    )
  }

  return (
    <div className="contact-form-wrap">
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="form-group">
          <label htmlFor="company">회사명 <span style={{ color: 'var(--accent)' }}>*</span></label>
          <input id="company" type="text" placeholder="주식회사 씨엠" {...register('company')} />
          {errors.company && <span className="form-error">{errors.company.message}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="name">담당자 성함 <span style={{ color: 'var(--accent)' }}>*</span></label>
          <input id="name" type="text" placeholder="홍길동" {...register('name')} />
          {errors.name && <span className="form-error">{errors.name.message}</span>}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label htmlFor="email">이메일 <span style={{ color: 'var(--accent)' }}>*</span></label>
            <input id="email" type="email" placeholder="example@company.com" {...register('email')} />
            {errors.email && <span className="form-error">{errors.email.message}</span>}
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label htmlFor="phone">연락처</label>
            <input id="phone" type="tel" placeholder="010-1234-5678" {...register('phone')} />
          </div>
        </div>
        <div style={{ marginBottom: '24px' }} />

        <div className="form-group">
          <label htmlFor="inquiry">문의 유형 <span style={{ color: 'var(--accent)' }}>*</span></label>
          <select id="inquiry" {...register('inquiry')}>
            <option value="">선택해주세요</option>
            {INQUIRY_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
          {errors.inquiry && <span className="form-error">{errors.inquiry.message}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="message">문의 내용 <span style={{ color: 'var(--accent)' }}>*</span></label>
          <textarea
            id="message"
            placeholder="도입을 검토 중인 설비 환경, 현재 문제점, 원하시는 솔루션 등을 자유롭게 작성해주세요."
            {...register('message')}
          />
          {errors.message && <span className="form-error">{errors.message.message}</span>}
        </div>

        {status === 'error' && (
          <div style={{
            padding: '12px 16px', background: '#fff3f3', border: '1px solid #f5c6c6',
            borderRadius: '8px', color: '#d32f2f', fontSize: '0.9rem', marginBottom: '20px',
          }}>
            ⚠️ {serverMsg}
          </div>
        )}

        <button type="submit" className="btn-submit" disabled={status === 'loading'}>
          {status === 'loading' ? '전송 중...' : '문의하기 →'}
        </button>
        <p style={{ textAlign: 'center', color: '#999', fontSize: '0.82rem', marginTop: '14px' }}>
          입력하신 정보는 문의 답변 목적으로만 사용되며 외부에 공유되지 않습니다.
        </p>
      </form>
    </div>
  )
}
