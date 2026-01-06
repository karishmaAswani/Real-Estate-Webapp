'use client'

import Image from 'next/image'
import { MapPin, Trash2 } from 'lucide-react'
import { useFavorites } from '@/components/FavoritesContext'

export default function FavoritesPage(){
	const { favorites, clearFavorites } = useFavorites()
	const items = Object.values(favorites)

	return (
		<div className="max-w-7xl mx-auto px-4 py-8">
			<div className="flex items-center justify-between mb-6">
				<h1 className="text-2xl md:text-3xl font-bold text-gray-900">Saved Favorites</h1>
				{items.length > 0 && (
					<button onClick={clearFavorites} className="inline-flex items-center text-sm text-red-600 hover:text-red-700">
						<Trash2 className="w-4 h-4 mr-2"/>Clear all
					</button>
				)}
			</div>

			{items.length === 0 ? (
				<p className="text-gray-600">No favorites yet. Tap the heart on a property to save it.</p>
			) : (
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
					{items.map((p) => (
						<a key={p.id} href={`/properties/${p.id}`} className="card overflow-hidden group">
							<div className="relative h-48">
								<Image src={p.image} alt={p.title} fill className="object-cover transition-transform duration-300 group-hover:scale-105" />
							</div>
							<div className="p-6">
								<h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-1">{p.title}</h3>
								<p className="text-gray-600 mb-3 flex items-center text-sm"><MapPin className="w-4 h-4 mr-1" />{p.location}</p>
								<div className="text-xl font-bold text-primary-600">{p.priceFormatted ?? p.price}</div>
							</div>
						</a>
					))}
				</div>
			)}
		</div>
	)
}
