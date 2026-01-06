'use client'

import Image from 'next/image'
import { Search, MapPin, Bed, Bath, Square, Star } from 'lucide-react'
import BannerSlider from '@/components/BannerSlider'
import FavoriteButton from '@/components/FavoriteButton'
import ShareButtons from '@/components/ShareButtons'
import SkeletonCard from '@/components/SkeletonCard'
import { useState } from 'react'

export default function Home() {
  const [loading, setLoading] = useState(true)
  const featuredProperties = [
    {
      id: 1,
      title: "Modern Downtown Apartment",
      location: "Downtown, City Center",
      price: "$450,000",
      beds: 2,
      baths: 2,
      sqft: 1200,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=500&h=300&fit=crop"
    },
    {
      id: 2,
      title: "Luxury Family Villa",
      location: "Suburban Heights",
      price: "$850,000",
      beds: 4,
      baths: 3,
      sqft: 2800,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=500&h=300&fit=crop"
    },
    {
      id: 3,
      title: "Cozy Studio Loft",
      location: "Arts District",
      price: "$280,000",
      beds: 1,
      baths: 1,
      sqft: 750,
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=500&h=300&fit=crop"
    },
    {
      id: 4,
      title: "Waterfront Penthouse",
      location: "Harbor View",
      price: "$1,200,000",
      beds: 3,
      baths: 2,
      sqft: 2000,
      rating: 5.0,
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=500&h=300&fit=crop"
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Banner Slider */}
      <BannerSlider />

      {/* Hero Section with Search */}
      <section className="relative py-12 md:py-16 bg-gradient-to-r from-primary-600 to-primary-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center text-white">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 md:mb-6">
              Find Your Perfect Home
            </h2>
            <p className="text-base sm:text-lg md:text-xl mb-6 md:mb-8 max-w-2xl mx-auto">
              Search through thousands of properties to find the one that matches your lifestyle and budget
            </p>
            
            {/* Search Bar */}
            <div className="max-w-4xl mx-auto bg-white rounded-lg p-2 md:p-3 shadow-lg">
              <div className="flex flex-col sm:flex-row gap-2 md:gap-3">
                <div className="flex-1 relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 md:w-5 md:h-5" />
                  <input
                    type="text"
                    placeholder="Enter city, neighborhood, or address"
                    className="w-full pl-10 pr-4 py-2 md:py-3 border-0 focus:ring-0 text-gray-900 text-sm md:text-base"
                  />
                </div>
                <div className="flex-1 relative">
                  <input
                    type="text"
                    placeholder="Property type"
                    className="w-full px-4 py-2 md:py-3 border-0 focus:ring-0 text-gray-900 text-sm md:text-base"
                  />
                </div>
                <button className="btn-primary px-6 md:px-8 py-2 md:py-3 text-sm md:text-base">
                  <Search className="w-4 h-4 md:w-5 md:h-5 inline mr-2" />
                  Search
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 md:mb-4">
              Featured Properties
            </h2>
          </div>

          {/* Skeletons while loading first image batch */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {Array.from({ length: 4 }).map((_, i) => (<SkeletonCard key={i}/>))}
            </div>
          ) : null}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {featuredProperties.map((property, idx) => (
              <a key={property.id} href={`/properties/${property.id}`} className="card overflow-hidden group">
                <div className="relative h-40 sm:h-48">
                  <Image
                    src={property.image}
                    alt={property.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    onLoad={() => { if (idx === featuredProperties.length - 1) setLoading(false) }}
                  />
                  <div className="absolute top-3 right-3 flex items-center space-x-2">
                    <div className="bg-white rounded-full px-2 py-1 text-xs md:text-sm font-medium text-gray-900">
                      {property.rating} <Star className="w-3 h-3 md:w-4 md:h-4 inline text-yellow-400" />
                    </div>
                    <FavoriteButton property={{ id: property.id, title: property.title, location: property.location, price: property.price, image: property.image }} />
                  </div>
                </div>
                <div className="p-4 md:p-6">
                  <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-2 line-clamp-1">
                    {property.title}
                  </h3>
                  <p className="text-gray-600 mb-3 flex items-center text-sm">
                    <MapPin className="w-3 h-3 md:w-4 md:h-4 mr-1 flex-shrink-0" />
                    <span className="line-clamp-1">{property.location}</span>
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-lg md:text-2xl font-bold text-primary-600">
                      {property.price}
                    </span>
                    <ShareButtons title={property.title} text={`Check out this property: ${property.title}`} url={typeof window !== 'undefined' ? `${window.location.origin}/properties/${property.id}` : `/properties/${property.id}`} />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-16 bg-primary-600">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4 md:mb-6">
            Ready to Find Your Perfect Home?
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-primary-100 mb-6 md:mb-8">
            Join thousands of satisfied customers who found their dream homes with us.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
            <a href="/properties" className="bg-white text-primary-600 hover:bg-gray-100 font-medium py-2 md:py-3 px-6 md:px-8 rounded-lg transition-colors duration-200 text-sm md:text-base">
              Browse Properties
            </a>
            <a href="/contact" className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-medium py-2 md:py-3 px-6 md:px-8 rounded-lg transition-colors duration-200 text-sm md:text-base">
              Contact Agent
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
