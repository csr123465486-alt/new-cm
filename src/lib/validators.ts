import { z } from 'zod'

export const contactSchema = z.object({
  company: z.string().min(2, '회사명을 2자 이상 입력해주세요.'),
  name:    z.string().min(2, '담당자 성함을 2자 이상 입력해주세요.'),
  email:   z.string().email('올바른 이메일 형식을 입력해주세요.'),
  phone:   z.string().optional(),
  inquiry: z.enum(
    ['솔루션 도입 문의', '기술 데모(PoC) 요청', '파트너십 제안', '기타 문의'],
    { errorMap: () => ({ message: '문의 유형을 선택해주세요.' }) }
  ),
  message: z.string().min(10, '문의 내용을 10자 이상 입력해주세요.'),
})

export type ContactSchema = z.infer<typeof contactSchema>
