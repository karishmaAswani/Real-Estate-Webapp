import { Resend } from 'resend'

export type EmailPayload = {
	to: string | string[]
	subject: string
	html: string
}

export async function sendEmail(payload: EmailPayload) {
	const apiKey = process.env.RESEND_API_KEY
	const from = process.env.MAIL_FROM || 'Real Estate App <onboarding@resend.dev>'
	if (!apiKey) throw new Error('RESEND_API_KEY is not set')
	const resend = new Resend(apiKey)
	return resend.emails.send({ from, ...payload })
}
