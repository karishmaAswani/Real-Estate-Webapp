'use client'

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'

export type FavoriteProperty = {
	id: number
	title: string
	location: string
	priceFormatted?: string
	price?: string
	image: string
}

type FavoritesContextType = {
	favorites: Record<number, FavoriteProperty>
	isFavorite: (id: number) => boolean
	toggleFavorite: (property: FavoriteProperty) => void
	clearFavorites: () => void
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined)

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
	const [favorites, setFavorites] = useState<Record<number, FavoriteProperty>>({})

	useEffect(() => {
		try {
			const raw = localStorage.getItem('favorites')
			if (raw) setFavorites(JSON.parse(raw))
		} catch {}
	}, [])

	useEffect(() => {
		try {
			localStorage.setItem('favorites', JSON.stringify(favorites))
		} catch {}
	}, [favorites])

	const isFavorite = (id: number) => Boolean(favorites[id])

	const toggleFavorite = (property: FavoriteProperty) => {
		setFavorites(prev => {
			const next = { ...prev }
			if (next[property.id]) {
				delete next[property.id]
			} else {
				next[property.id] = property
			}
			return next
		})
	}

	const clearFavorites = () => setFavorites({})

	const value = useMemo(() => ({ favorites, isFavorite, toggleFavorite, clearFavorites }), [favorites])

	return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}

export function useFavorites() {
	const ctx = useContext(FavoritesContext)
	if (!ctx) throw new Error('useFavorites must be used within FavoritesProvider')
	return ctx
}
