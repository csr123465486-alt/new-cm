import nodemailer from 'nodemailer';

export interface ContactFormData {
  company: string;
  name: string;
  phone: string;
  email: string;
  message: string;
}

export async function sendContactEmail(data: ContactFormData): Promise<void> {
  // Nodemailer transporter — 환경변수로 설정
  // .env.local 에 SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS 설정 필요
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.naver.com',
    port: Number(process.env.SMTP_PORT) || 465,
    secure: true,
    auth: {
      user: process.env.SMTP_USER || 'cm2407@naver.com',
      pass: process.env.SMTP_PASS || '',
    },
  });

  const mailOptions = {
    from: `"씨엠 웹사이트 문의" <${process.env.SMTP_USER || 'cm2407@naver.com'}>`,
    to: 'cm2407@naver.com',
    replyTo: data.email,
    subject: `[CM 홈페이지 문의] ${data.company} - ${data.name}`,
    html: `
      <div style="font-family: 'Noto Sans KR', sans-serif; max-width: 600px; margin: 0 auto; padding: 30px; border: 1px solid #e0e0e0; border-radius: 10px;">
        <h2 style="color: #0056b3; border-bottom: 2px solid #0056b3; padding-bottom: 15px;">
          CM 홈페이지 솔루션 도입 문의
        </h2>
        <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
          <tr style="border-bottom: 1px solid #f0f0f0;">
            <td style="padding: 12px; color: #888; font-weight: bold; width: 120px;">회사명</td>
            <td style="padding: 12px; color: #111;">${data.company}</td>
          </tr>
          <tr style="border-bottom: 1px solid #f0f0f0;">
            <td style="padding: 12px; color: #888; font-weight: bold;">담당자명</td>
            <td style="padding: 12px; color: #111;">${data.name}</td>
          </tr>
          <tr style="border-bottom: 1px solid #f0f0f0;">
            <td style="padding: 12px; color: #888; font-weight: bold;">전화번호</td>
            <td style="padding: 12px; color: #111;">${data.phone}</td>
          </tr>
          <tr style="border-bottom: 1px solid #f0f0f0;">
            <td style="padding: 12px; color: #888; font-weight: bold;">이메일</td>
            <td style="padding: 12px; color: #0056b3;">${data.email}</td>
          </tr>
          <tr>
            <td style="padding: 12px; color: #888; font-weight: bold; vertical-align: top;">문의내용</td>
            <td style="padding: 12px; color: #111; white-space: pre-wrap;">${data.message}</td>
          </tr>
        </table>
        <p style="margin-top: 30px; color: #999; font-size: 0.85rem; text-align: center;">
          본 메일은 CM 공식 홈페이지 온라인 문의 폼에서 자동 발송되었습니다.
        </p>
      </div>
    `,
  };

  await transporter.sendMail(mailOptions);
}
