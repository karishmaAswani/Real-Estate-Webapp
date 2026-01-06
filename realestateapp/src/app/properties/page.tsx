'use client'

import { useState, useMemo } from 'react'
import Image from 'next/image'
import { Search, MapPin, Bed, Bath, Square, Star, Filter, SlidersHorizontal, X } from 'lucide-react'
import FavoriteButton from '@/components/FavoriteButton'
import ShareButtons from '@/components/ShareButtons'
import SkeletonCard from '@/components/SkeletonCard'

interface Property {
  id: number
  title: string
  location: string
  price: number
  priceFormatted: string
  beds: number
  baths: number
  sqft: number
  rating: number
  type: string
  image: string
}

const properties: Property[] = [
  { id: 1, title: "Modern Downtown Apartment", location: "Downtown, City Center", price: 450000, priceFormatted: "$450,000", beds: 2, baths: 2, sqft: 1200, rating: 4.8, type: "Apartment", image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=500&h=300&fit=crop" },
  { id: 2, title: "Luxury Family Villa", location: "Suburban Heights", price: 850000, priceFormatted: "$850,000", beds: 4, baths: 3, sqft: 2800, rating: 4.9, type: "Villa", image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=500&h=300&fit=crop" },
  { id: 3, title: "Cozy Studio Loft", location: "Arts District", price: 280000, priceFormatted: "$280,000", beds: 1, baths: 1, sqft: 750, rating: 4.6, type: "Studio", image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=500&h=300&fit=crop" },
  { id: 4, title: "Waterfront Penthouse", location: "Harbor View", price: 1200000, priceFormatted: "$1,200,000", beds: 3, baths: 2, sqft: 2000, rating: 5.0, type: "Penthouse", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=500&h=300&fit=crop" },
  { id: 5, title: "Garden Townhouse", location: "Green Meadows", price: 650000, priceFormatted: "$650,000", beds: 3, baths: 2, sqft: 1800, rating: 4.7, type: "Townhouse", image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=500&h=300&fit=crop" },
  { id: 6, title: "Mountain Cabin Retreat", location: "Alpine Valley", price: 420000, priceFormatted: "$420,000", beds: 2, baths: 1, sqft: 1100, rating: 4.5, type: "Cabin", image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=500&h=300&fit=crop" },
  { id: 7, title: "Urban Loft Space", location: "Industrial District", price: 380000, priceFormatted: "$380,000", beds: 1, baths: 1, sqft: 900, rating: 4.4, type: "Loft", image: "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=500&h=300&fit=crop" },
  { id: 8, title: "Beachfront Condo", location: "Ocean Drive", price: 780000, priceFormatted: "$780,000", beds: 2, baths: 2, sqft: 1400, rating: 4.9, type: "Condo", image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=500&h=300&fit=crop" }
]

export default function PropertiesPage() {
  const [filters, setFilters] = useState({
    search: '',
    type: '',
    minPrice: '',
    maxPrice: '',
    minBeds: '',
    sortBy: 'relevance'
  })
  const [showMobileFilters, setShowMobileFilters] = useState(false)
  const [loading, setLoading] = useState(true)

  const filteredProperties = useMemo(() => {
    let filtered = [...properties]
    if (filters.search) {
      filtered = filtered.filter(p => p.title.toLowerCase().includes(filters.search.toLowerCase()) || p.location.toLowerCase().includes(filters.search.toLowerCase()))
    }
    if (filters.type) filtered = filtered.filter(p => p.type === filters.type)
    if (filters.minPrice) filtered = filtered.filter(p => p.price >= parseInt(filters.minPrice))
    if (filters.maxPrice) filtered = filtered.filter(p => p.price <= parseInt(filters.maxPrice))
    if (filters.minBeds) filtered = filtered.filter(p => p.beds >= parseInt(filters.minBeds))
    switch (filters.sortBy) {
      case 'price-low': filtered.sort((a,b)=>a.price-b.price); break
      case 'price-high': filtered.sort((a,b)=>b.price-a.price); break
      case 'newest': filtered.sort((a,b)=>b.id-a.id); break
      case 'rating': filtered.sort((a,b)=>b.rating-a.rating); break
    }
    return filtered
  }, [filters])

  const handleFilterChange = (key: string, value: string) => setFilters(prev => ({ ...prev, [key]: value }))
  const clearFilters = () => setFilters({ search:'', type:'', minPrice:'', maxPrice:'', minBeds:'', sortBy:'relevance' })
  const hasActiveFilters = Object.values(filters).some(v => v !== '' && v !== 'relevance')

  const origin = typeof window !== 'undefined' ? window.location.origin : ''

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6 md:py-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2 md:mb-4">Browse Properties</h1>
          <p className="text-lg md:text-xl text-gray-600">Discover {filteredProperties.length} amazing properties in your area</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 md:py-8">
        <div className="flex flex-col lg:flex-row gap-6 md:gap-8">
          {/* Mobile Filter Toggle */}
          <div className="lg:hidden flex items-center justify-between">
            <button onClick={() => setShowMobileFilters(!showMobileFilters)} className="flex items-center space-x-2 bg-white px-4 py-2 rounded-lg shadow-sm border">
              <Filter className="w-5 h-5" />
              <span>Filters</span>
              {hasActiveFilters && (<span className="bg-primary-600 text-white text-xs px-2 py-1 rounded-full">{Object.values(filters).filter(v => v !== '' && v !== 'relevance').length}</span>)}
            </button>
            {hasActiveFilters && (<button onClick={clearFilters} className="text-sm text-primary-600 hover:text-primary-700">Clear All</button>)}
          </div>

          {/* Filters Sidebar */}
          <div className={`lg:w-1/4 ${showMobileFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white rounded-lg shadow-sm p-4 md:p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center"><Filter className="w-5 h-5 mr-2" />Filters</h3>
                <button onClick={() => setShowMobileFilters(false)} className="lg:hidden text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input type="text" placeholder="Property name or location" value={filters.search} onChange={(e)=>handleFilterChange('search', e.target.value)} className="input-field pl-10" />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Property Type</label>
                <select value={filters.type} onChange={(e)=>handleFilterChange('type', e.target.value)} className="input-field">
                  <option value="">All Types</option>
                  <option value="Apartment">Apartment</option>
                  <option value="Villa">Villa</option>
                  <option value="Studio">Studio</option>
                  <option value="Penthouse">Penthouse</option>
                  <option value="Townhouse">Townhouse</option>
                  <option value="Cabin">Cabin</option>
                  <option value="Loft">Loft</option>
                  <option value="Condo">Condo</option>
                </select>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
                <div className="grid grid-cols-2 gap-2">
                  <input type="number" placeholder="Min" value={filters.minPrice} onChange={(e)=>handleFilterChange('minPrice', e.target.value)} className="input-field text-sm" />
                  <input type="number" placeholder="Max" value={filters.maxPrice} onChange={(e)=>handleFilterChange('maxPrice', e.target.value)} className="input-field text-sm" />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Bedrooms</label>
                <select value={filters.minBeds} onChange={(e)=>handleFilterChange('minBeds', e.target.value)} className="input-field">
                  <option value="">Any</option>
                  <option value="1">1+</option>
                  <option value="2">2+</option>
                  <option value="3">3+</option>
                  <option value="4">4+</option>
                </select>
              </div>

              {hasActiveFilters && (<button onClick={clearFilters} className="w-full btn-secondary mb-4">Clear Filters</button>)}
              <button className="w-full btn-primary">Apply Filters</button>
            </div>
          </div>

          {/* Properties Grid */}
          <div className="lg:w-3/4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
              <div className="flex items-center space-x-4">
                <span className="text-gray-600 text-sm">Sort by:</span>
                <select value={filters.sortBy} onChange={(e)=>handleFilterChange('sortBy', e.target.value)} className="input-field w-auto text-sm">
                  <option value="relevance">Relevance</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="newest">Newest First</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
              <div className="text-gray-600 text-sm">Showing {filteredProperties.length} of {properties.length} properties</div>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
                {Array.from({ length: 6 }).map((_, i) => (<SkeletonCard key={i}/>))}
              </div>
            ) : null}

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
              {filteredProperties.map((property, idx) => (
                <a key={property.id} href={`/properties/${property.id}`} className="card overflow-hidden group">
                  <div className="relative h-48">
                    <Image src={property.image} alt={property.title} fill className="object-cover transition-transform duration-300 group-hover:scale-105" onLoad={() => { if (idx === filteredProperties.length - 1) setLoading(false) }} />
                    <div className="absolute top-3 left-3 bg-primary-600 text-white px-2 py-1 rounded text-sm font-medium">{property.type}</div>
                    <div className="absolute top-3 right-3 flex items-center space-x-2">
                      <div className="bg-white rounded-full px-2 py-1 text-sm font-medium text-gray-900">{property.rating} <Star className="w-4 h-4 inline text-yellow-400" /></div>
                      <FavoriteButton property={{ id: property.id, title: property.title, location: property.location, priceFormatted: property.priceFormatted, image: property.image }} />
                    </div>
                  </div>
                  <div className="p-4 md:p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-1">{property.title}</h3>
                    <p className="text-gray-600 mb-3 flex items-center text-sm"><MapPin className="w-4 h-4 mr-1 flex-shrink-0" /><span className="line-clamp-1">{property.location}</span></p>
                    <div className="flex items-center justify-between">
                      <span className="text-xl md:text-2xl font-bold text-primary-600">{property.priceFormatted}</span>
                      <ShareButtons title={property.title} text={`Check out this property: ${property.title}`} url={`${origin}/properties/${property.id}`} />
                    </div>
                  </div>
                </a>
              ))}
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}
