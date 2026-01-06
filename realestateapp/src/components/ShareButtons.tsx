'use client'

import { useMemo, useState } from 'react'
import { Share2, Copy, Check, MessageCircle, Twitter, Facebook } from 'lucide-react'

export default function ShareButtons({
	title,
	text,
	url
}:{
	title: string
	text: string
	url: string
}){
	const [copied, setCopied] = useState(false)

	const encoded = useMemo(() => ({
		url: encodeURIComponent(url),
		text: encodeURIComponent(text || title),
		title: encodeURIComponent(title)
	}), [url, text, title])

	const shareNative = async () => {
		try {
			// @ts-ignore
			if (navigator.share) {
				await navigator.share({ title, text, url })
				return true
			}
		} catch {}
		return false
	}

	const copyLink = async () => {
		try {
			await navigator.clipboard.writeText(url)
			setCopied(true)
			setTimeout(() => setCopied(false), 1500)
		} catch {}
	}

	const openWindow = (shareUrl: string) => {
		window.open(shareUrl, '_blank', 'noopener,noreferrer')
	}

	const onWhatsApp = () => openWindow(`https://wa.me/?text=${encoded.text}%20${encoded.url}`)
	const onTwitter  = () => openWindow(`https://twitter.com/intent/tweet?text=${encoded.text}&url=${encoded.url}`)
	const onFacebook = () => openWindow(`https://www.facebook.com/sharer/sharer.php?u=${encoded.url}`)

	return (
		<div className="flex items-center space-x-2">
			{/* Native Share (if available) */}
			<button
				onClick={shareNative}
				className="inline-flex items-center px-2.5 py-1.5 border rounded-lg text-xs text-gray-700 hover:bg-gray-50"
				title="Share"
			>
				<Share2 className="w-4 h-4"/>
			</button>

			{/* WhatsApp */}
			<button
				onClick={onWhatsApp}
				className="inline-flex items-center px-2.5 py-1.5 border rounded-lg text-xs text-gray-700 hover:bg-gray-50"
				title="Share on WhatsApp"
			>
				<MessageCircle className="w-4 h-4"/>
			</button>

			{/* Twitter/X */}
			<button
				onClick={onTwitter}
				className="inline-flex items-center px-2.5 py-1.5 border rounded-lg text-xs text-gray-700 hover:bg-gray-50"
				title="Share on Twitter/X"
			>
				<Twitter className="w-4 h-4"/>
			</button>

			{/* Facebook */}
			<button
				onClick={onFacebook}
				className="inline-flex items-center px-2.5 py-1.5 border rounded-lg text-xs text-gray-700 hover:bg-gray-50"
				title="Share on Facebook"
			>
				<Facebook className="w-4 h-4"/>
			</button>

			{/* Copy Link */}
			<button
				onClick={copyLink}
				className="inline-flex items-center px-2.5 py-1.5 border rounded-lg text-xs text-gray-700 hover:bg-gray-50"
				title="Copy link"
			>
				{copied ? <Check className="w-4 h-4 text-green-600"/> : <Copy className="w-4 h-4"/>}
			</button>
		</div>
	)
}
