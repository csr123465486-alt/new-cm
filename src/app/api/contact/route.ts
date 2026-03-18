import { NextRequest, NextResponse } from 'next/server'
import { contactSchema } from '@/lib/validators'
import { sendContactEmail } from '@/lib/mailer'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()

    // Zod 유효성 검증
    const parsed = contactSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, message: '입력 값이 유효하지 않습니다.', errors: parsed.error.flatten() },
        { status: 400 }
      )
    }

    // 이메일 전송
    const result = await sendContactEmail(parsed.data)

    if (result.error) {
      console.error('[Contact API] Resend error:', result.error)
      return NextResponse.json(
        { success: false, message: '이메일 전송에 실패했습니다. 잠시 후 다시 시도해주세요.' },
        { status: 500 }
      )
    }

    return NextResponse.json({ success: true, message: '문의가 성공적으로 접수되었습니다.' })
  } catch (err) {
    console.error('[Contact API] Unexpected error:', err)
    return NextResponse.json(
      { success: false, message: '서버 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}
