'use client'

import { Heart } from 'lucide-react'
import { useFavorites, FavoriteProperty } from './FavoritesContext'

export default function FavoriteButton({ property }: { property: FavoriteProperty }){
	const { isFavorite, toggleFavorite } = useFavorites()
	const active = isFavorite(property.id)
	return (
		<button
			aria-label={active ? 'Remove from favorites' : 'Add to favorites'}
			onClick={(e) => { e.preventDefault(); toggleFavorite(property) }}
			className={`p-2 rounded-full border transition-colors ${active ? 'bg-red-50 border-red-200' : 'bg-white border-gray-200 hover:bg-gray-50'}`}
		>
			<Heart className={`w-5 h-5 ${active ? 'fill-red-500 text-red-500' : ''}`} />
		</button>
	)
}
