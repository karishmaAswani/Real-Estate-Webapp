import { NextResponse } from 'next/server'
import { sendEmail } from '@/lib/email'

export async function POST(request: Request) {
	try {
		const body = await request.json()
		const { firstName, lastName, email, phone, subject, message } = body || {}

		if (!firstName || !lastName || !email || !phone || !subject || !message) {
			return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
		}

		const to = process.env.MAIL_TO || process.env.MAIL_FROM
		if (!to) return NextResponse.json({ error: 'Mail destination not configured' }, { status: 500 })

		await sendEmail({
			to,
			subject: `Contact form: ${subject}`,
			html: `
				<h2>New Contact Form Submission</h2>
				<p><strong>Name:</strong> ${firstName} ${lastName}</p>
				<p><strong>Email:</strong> ${email}</p>
				<p><strong>Phone:</strong> ${phone}</p>
				<p><strong>Subject:</strong> ${subject}</p>
				<p><strong>Message:</strong></p>
				<p>${message.replace(/\n/g, '<br/>')}</p>
			`
		})

		return NextResponse.json({ ok: true })
	} catch (err: any) {
		return NextResponse.json({ error: err?.message || 'Unknown error' }, { status: 500 })
	}
}
