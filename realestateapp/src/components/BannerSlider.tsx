'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react'

interface Banner {
  id: number
  title: string
  subtitle: string
  description: string
  image: string
  ctaText: string
  ctaLink: string
  bgColor: string
}

const banners: Banner[] = [
  {
    id: 1,
    title: "Luxury Properties",
    subtitle: "Premium Collection",
    description: "Discover our exclusive selection of luxury properties in the most desirable locations. Experience the epitome of sophisticated living.",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&h=600&fit=crop",
    ctaText: "Explore Collection",
    ctaLink: "/properties",
    bgColor: "from-blue-600 to-purple-700"
  },
  {
    id: 2,
    title: "New Listings",
    subtitle: "Just Added",
    description: "Be the first to see our latest property listings. Fresh opportunities await in prime locations with competitive pricing.",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&h=600&fit=crop",
    ctaText: "View New Listings",
    ctaLink: "/properties",
    bgColor: "from-green-600 to-teal-700"
  },
  {
    id: 3,
    title: "Investment Opportunities",
    subtitle: "Smart Real Estate",
    description: "Build your portfolio with our carefully selected investment properties. High returns and strategic locations guaranteed.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&h=600&fit=crop",
    ctaText: "Learn More",
    ctaLink: "/contact",
    bgColor: "from-orange-600 to-red-700"
  },
  {
    id: 4,
    title: "First-Time Buyers",
    subtitle: "Your Dream Home Awaits",
    description: "Special programs and guidance for first-time homebuyers. Let us help you find the perfect starter home.",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&h=600&fit=crop",
    ctaText: "Get Started",
    ctaLink: "/contact",
    bgColor: "from-indigo-600 to-blue-700"
  }
]

export default function BannerSlider() {
  const [currentBanner, setCurrentBanner] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [touchStart, setTouchStart] = useState(0)
  const [touchEnd, setTouchEnd] = useState(0)

  useEffect(() => {
    if (!isPlaying) return

    const interval = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % banners.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isPlaying])

  const goToBanner = (index: number) => {
    setCurrentBanner(index)
  }

  const goToPrevious = () => {
    setCurrentBanner((prev) => (prev - 1 + banners.length) % banners.length)
  }

  const goToNext = () => {
    setCurrentBanner((prev) => (prev + 1) % banners.length)
  }

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  // Touch handlers for mobile swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX)
  }

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return
    
    const distance = touchStart - touchEnd
    const isLeftSwipe = distance > 50
    const isRightSwipe = distance < -50

    if (isLeftSwipe) {
      goToNext()
    }
    if (isRightSwipe) {
      goToPrevious()
    }

    setTouchStart(0)
    setTouchEnd(0)
  }

  return (
    <section className="relative h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] overflow-hidden bg-gray-900">
      {/* Banner Slides */}
      {banners.map((banner, index) => (
        <div
          key={banner.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentBanner ? 'opacity-100' : 'opacity-0'
          }`}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Background Image */}
          <div className="absolute inset-0">
            <Image
              src={banner.image}
              alt={banner.title}
              fill
              className="object-cover"
              priority={index === 0}
            />
            <div className="absolute inset-0 bg-black bg-opacity-40"></div>
          </div>

          {/* Content */}
          <div className="relative z-10 flex items-center h-full">
            <div className="max-w-7xl mx-auto px-4 w-full">
              <div className="max-w-2xl">
                <div className={`inline-block px-3 py-1 md:px-4 md:py-2 rounded-full text-white text-xs md:text-sm font-medium mb-3 md:mb-4 bg-gradient-to-r ${banner.bgColor}`}>
                  {banner.subtitle}
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold text-white mb-3 md:mb-4 leading-tight">
                  {banner.title}
                </h2>
                <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-200 mb-6 md:mb-8 leading-relaxed hidden sm:block">
                  {banner.description}
                </p>
                <a
                  href={banner.ctaLink}
                  className="inline-flex items-center px-4 py-2 md:px-8 md:py-4 bg-white text-gray-900 font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-200 text-sm md:text-base"
                >
                  {banner.ctaText}
                </a>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows - Hidden on mobile */}
      <button
        onClick={goToPrevious}
        className="absolute left-2 md:left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 md:p-3 rounded-full transition-all duration-200 backdrop-blur-sm hidden sm:block"
      >
        <ChevronLeft className="w-4 h-4 md:w-6 md:h-6" />
      </button>
      
      <button
        onClick={goToNext}
        className="absolute right-2 md:right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 md:p-3 rounded-full transition-all duration-200 backdrop-blur-sm hidden sm:block"
      >
        <ChevronRight className="w-4 h-4 md:w-6 md:h-6" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-3 md:bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2 md:space-x-3">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => goToBanner(index)}
            className={`w-2 h-2 md:w-3 md:h-3 rounded-full transition-all duration-200 ${
              index === currentBanner
                ? 'bg-white scale-125'
                : 'bg-white bg-opacity-50 hover:bg-opacity-75'
            }`}
          />
        ))}
      </div>

      {/* Play/Pause Button - Hidden on mobile */}
      <button
        onClick={togglePlayPause}
        className="absolute bottom-3 md:bottom-6 right-3 md:right-6 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 md:p-3 rounded-full transition-all duration-200 backdrop-blur-sm hidden sm:block"
      >
        {isPlaying ? <Pause className="w-4 h-4 md:w-5 md:h-5" /> : <Play className="w-4 h-4 md:w-5 md:h-5" />}
      </button>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 h-1 bg-white bg-opacity-30 w-full">
        <div
          className="h-full bg-white transition-all duration-1000 ease-linear"
          style={{
            width: isPlaying ? `${((currentBanner + 1) / banners.length) * 100}%` : '0%'
          }}
        />
      </div>

      {/* Mobile Swipe Indicator */}
      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 text-white text-xs opacity-70 sm:hidden">
        ← Swipe to navigate →
      </div>
    </section>
  )
}
