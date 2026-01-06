'use client'

export default function MapEmbed({ query }: { query: string }){
	const q = encodeURIComponent(query)
	const src = `https://www.google.com/maps?q=${q}&output=embed`
	return (
		<div className="w-full h-64 md:h-80 rounded-lg overflow-hidden">
			<iframe
				title="Map"
				className="w-full h-full"
				src={src}
				loading="lazy"
				referrerPolicy="no-referrer-when-downgrade"
			/>
		</div>
	)
}
