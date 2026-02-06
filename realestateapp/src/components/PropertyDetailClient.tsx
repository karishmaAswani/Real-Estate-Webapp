'use client'

import { useState } from 'react'
import Image from 'next/image'
import { MapPin, Bed, Bath, Square, Car, Star, Phone, Mail, Calendar, Users, Home, Shield, Send, CheckCircle, AlertCircle, Clock } from 'lucide-react'
import MortgageCalculator from '@/components/MortgageCalculator'
import MapEmbed from '@/components/MapEmbed'

export default function PropertyDetailClient({ property }: { property: any }) {
    const [contactForm, setContactForm] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    })

    const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
    const [formErrors, setFormErrors] = useState<Record<string, string>>({})
    const [selectedImage, setSelectedImage] = useState(0)

    const validateContactForm = () => {
        const errors: Record<string, string> = {}

        if (!contactForm.name.trim()) errors.name = 'Name is required'
        if (!contactForm.email.trim()) {
            errors.email = 'Email is required'
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactForm.email)) {
            errors.email = 'Please enter a valid email'
        }
        if (!contactForm.phone.trim()) errors.phone = 'Phone number is required'
        if (!contactForm.message.trim()) errors.message = 'Message is required'

        setFormErrors(errors)
        return Object.keys(errors).length === 0
    }

    const handleContactSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!validateContactForm()) return

        setFormStatus('submitting')

        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    firstName: contactForm.name,
                    lastName: '(Property Inquiry)',
                    email: contactForm.email,
                    phone: contactForm.phone,
                    subject: 'Property Inquiry',
                    message: contactForm.message || `Interested in: ${property.title} (#${property.id})`
                })
            })

            if (!res.ok) throw new Error(await res.text())

            setFormStatus('success')
            setContactForm({ name: '', email: '', phone: '', message: '' })
            setTimeout(() => setFormStatus('idle'), 5000)
        } catch (error) {
            setFormStatus('error')
            setTimeout(() => setFormStatus('idle'), 5000)
        }
    }

    const handleInputChange = (field: string, value: string) => {
        setContactForm(prev => ({ ...prev, [field]: value }))
        if (formErrors[field]) {
            setFormErrors(prev => ({ ...prev, [field]: '' }))
        }
    }

    const handleAgentContact = (method: 'phone' | 'email') => {
        if (method === 'phone') {
            window.location.href = `tel:${property.agent.phone}`
        } else if (method === 'email') {
            window.location.href = `mailto:${property.agent.email}?subject=Inquiry about ${property.title}`
        }
    }

    const handleScheduleViewing = () => {
        alert('Scheduling system would open here. You can integrate with Calendly, Acuity, or similar services.')
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white shadow-sm">
                <div className="max-w-7xl mx-auto px-4 py-6">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div>
                            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">{property.title}</h1>
                            <p className="text-base md:text-lg text-gray-600 flex items-center mt-2">
                                <MapPin className="w-4 h-5 md:w-5 md:h-5 mr-2" />
                                {property.location}
                            </p>
                        </div>
                        <div className="text-center md:text-right">
                            <div className="text-2xl md:text-3xl font-bold text-primary-600">{property.price}</div>
                            {property.originalPrice && (
                                <div className="text-base md:text-lg text-gray-500 line-through">{property.originalPrice}</div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Image Gallery */}
                        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                            <div className="relative h-64 md:h-96">
                                <Image
                                    src={property.images[selectedImage]}
                                    alt={property.title}
                                    fill
                                    className="object-cover"
                                />
                                <div className="absolute top-4 left-4 bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                                    {property.status}
                                </div>
                                <div className="absolute top-4 right-4 bg-white text-gray-900 px-3 py-1 rounded-full text-sm font-medium flex items-center">
                                    <Star className="w-4 h-4 mr-1 text-yellow-400" />
                                    {property.rating}
                                </div>
                            </div>

                            {/* Thumbnail Gallery */}
                            <div className="p-4">
                                <div className="grid grid-cols-5 gap-2">
                                    {property.images.map((image: string, index: number) => (
                                        <button
                                            key={index}
                                            onClick={() => setSelectedImage(index)}
                                            className={`relative h-16 md:h-20 rounded-lg overflow-hidden cursor-pointer transition-all duration-200 ${index === selectedImage ? 'ring-2 ring-primary-500' : 'hover:opacity-80'
                                                }`}
                                        >
                                            <Image
                                                src={image}
                                                alt={`${property.title} ${index + 1}`}
                                                fill
                                                className="object-cover"
                                            />
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Property Details */}
                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Property Details</h2>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-8">
                                <div className="text-center">
                                    <div className="bg-primary-100 rounded-lg p-4">
                                        <Bed className="w-6 h-6 md:w-8 md:h-8 text-primary-600 mx-auto mb-2" />
                                        <div className="text-xl md:text-2xl font-bold text-gray-900">{property.beds}</div>
                                        <div className="text-xs md:text-sm text-gray-600">Bedrooms</div>
                                    </div>
                                </div>
                                <div className="text-center">
                                    <div className="bg-primary-100 rounded-lg p-4">
                                        <Bath className="w-6 h-6 md:w-8 md:h-8 text-primary-600 mx-auto mb-2" />
                                        <div className="text-xl md:text-2xl font-bold text-gray-900">{property.baths}</div>
                                        <div className="text-xs md:text-sm text-gray-600">Bathrooms</div>
                                    </div>
                                </div>
                                <div className="text-center">
                                    <div className="bg-primary-100 rounded-lg p-4">
                                        <Square className="w-6 h-6 md:w-8 md:h-8 text-primary-600 mx-auto mb-2" />
                                        <div className="text-xl md:text-2xl font-bold text-gray-900">{property.sqft}</div>
                                        <div className="text-xs md:text-sm text-gray-600">Sq Ft</div>
                                    </div>
                                </div>
                                <div className="text-center">
                                    <div className="bg-primary-100 rounded-lg p-4">
                                        <Car className="w-6 h-6 md:w-8 md:h-8 text-primary-600 mx-auto mb-2" />
                                        <div className="text-xl md:text-2xl font-bold text-gray-900">2</div>
                                        <div className="text-xs md:text-sm text-gray-600">Garage</div>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                                <div>
                                    <h3 className="font-semibold text-gray-900 mb-2">Property Information</h3>
                                    <div className="space-y-2 text-sm text-gray-600">
                                        <div className="flex justify-between">
                                            <span>Property Type:</span>
                                            <span>{property.propertyType}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span>Year Built:</span>
                                            <span>{property.yearBuilt}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span>Lot Size:</span>
                                            <span>{property.lotSize}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span>Status:</span>
                                            <span className="text-green-600 font-medium">{property.status}</span>
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900 mb-2">Additional Features</h3>
                                    <div className="grid grid-cols-1 gap-2">
                                        {property.features.slice(0, 6).map((feature: string, index: number) => (
                                            <div key={index} className="flex items-center text-sm text-gray-600">
                                                <Shield className="w-4 h-4 text-green-500 mr-2" />
                                                {feature}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="font-semibold text-gray-900 mb-3">Description</h3>
                                <p className="text-gray-600 leading-relaxed">{property.description}</p>
                            </div>
                        </div>

                        {/* Amenities */}
                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Amenities</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {property.features.map((feature: string, index: number) => (
                                    <div key={index} className="flex items-center text-gray-600">
                                        <Home className="w-5 h-5 text-primary-600 mr-3" />
                                        {feature}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Location */}
                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">Location</h2>
                            <MapEmbed query={property.location} />
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Contact Agent */}
                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <h3 className="text-xl font-bold text-gray-900 mb-4">Contact Agent</h3>

                            <div className="flex items-center space-x-4 mb-6">
                                <div className="relative w-16 h-16">
                                    <Image
                                        src={property.agent.image}
                                        alt={property.agent.name}
                                        fill
                                        className="object-cover rounded-full"
                                    />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-gray-900">{property.agent.name}</h4>
                                    <p className="text-sm text-gray-600 mb-1">{property.agent.role}</p>
                                    <div className="flex items-center text-sm text-gray-600">
                                        <Star className="w-4 h-4 text-yellow-400 mr-1" />
                                        {property.agent.rating} ({property.agent.propertiesSold} properties sold)
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-3 mb-6">
                                <button
                                    onClick={() => handleAgentContact('phone')}
                                    className="w-full flex items-center justify-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200"
                                >
                                    <Phone className="w-4 h-4" />
                                    <span>{property.agent.phone}</span>
                                </button>
                                <button
                                    onClick={() => handleAgentContact('email')}
                                    className="w-full flex items-center justify-center space-x-2 bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium py-2 px-4 rounded-lg transition-colors duration-200"
                                >
                                    <Mail className="w-4 h-4" />
                                    <span>Email Agent</span>
                                </button>
                            </div>

                            <button
                                onClick={handleScheduleViewing}
                                className="w-full btn-primary mb-3"
                            >
                                Schedule Viewing
                            </button>
                        </div>

                        {/* Mortgage Calculator */}
                        <MortgageCalculator price={Number(property.price.replace(/[^0-9.]/g, ''))} />

                        {/* Quick Contact Form */}
                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <h3 className="text-xl font-bold text-gray-900 mb-4">Interested in this property?</h3>

                            {/* Success/Error Messages */}
                            {formStatus === 'success' && (
                                <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg flex items-center">
                                    <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                                    <span className="text-green-800 text-sm">Message sent! We'll contact you soon.</span>
                                </div>
                            )}

                            {formStatus === 'error' && (
                                <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center">
                                    <AlertCircle className="w-4 h-4 text-red-600 mr-2" />
                                    <span className="text-red-800 text-sm">Failed to send message. Please try again.</span>
                                </div>
                            )}

                            <form onSubmit={handleContactSubmit} className="space-y-4">
                                <div>
                                    <input
                                        type="text"
                                        placeholder="Your Name *"
                                        value={contactForm.name}
                                        onChange={(e) => handleInputChange('name', e.target.value)}
                                        className={`input-field ${formErrors.name ? 'border-red-500 focus:ring-red-500' : ''}`}
                                    />
                                    {formErrors.name && (
                                        <p className="mt-1 text-xs text-red-600">{formErrors.name}</p>
                                    )}
                                </div>
                                <div>
                                    <input
                                        type="email"
                                        placeholder="Your Email *"
                                        value={contactForm.email}
                                        onChange={(e) => handleInputChange('email', e.target.value)}
                                        className={`input-field ${formErrors.email ? 'border-red-500 focus:ring-red-500' : ''}`}
                                    />
                                    {formErrors.email && (
                                        <p className="mt-1 text-xs text-red-600">{formErrors.email}</p>
                                    )}
                                </div>
                                <div>
                                    <input
                                        type="tel"
                                        placeholder="Your Phone *"
                                        value={contactForm.phone}
                                        onChange={(e) => handleInputChange('phone', e.target.value)}
                                        className={`input-field ${formErrors.phone ? 'border-red-500 focus:ring-red-500' : ''}`}
                                    />
                                    {formErrors.phone && (
                                        <p className="mt-1 text-xs text-red-600">{formErrors.phone}</p>
                                    )}
                                </div>
                                <div>
                                    <textarea
                                        rows={3}
                                        placeholder="Message (optional)"
                                        value={contactForm.message}
                                        onChange={(e) => handleInputChange('message', e.target.value)}
                                        className={`input-field ${formErrors.message ? 'border-red-500 focus:ring-red-500' : ''}`}
                                    ></textarea>
                                    {formErrors.message && (
                                        <p className="mt-1 text-xs text-red-600">{formErrors.message}</p>
                                    )}
                                </div>
                                <button
                                    type="submit"
                                    disabled={formStatus === 'submitting'}
                                    className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                                >
                                    {formStatus === 'submitting' ? (
                                        <>
                                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                                            Sending...
                                        </>
                                    ) : (
                                        <>
                                            <Send className="w-4 h-4 mr-2" />
                                            Get More Information
                                        </>
                                    )}
                                </button>
                            </form>
                        </div>

                        {/* Property Highlights */}
                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <h3 className="text-xl font-bold text-gray-900 mb-4">Property Highlights</h3>
                            <div className="space-y-3">
                                <div className="flex items-center text-sm text-gray-600">
                                    <Calendar className="w-4 h-4 text-primary-600 mr-3" />
                                    Listed 2 weeks ago
                                </div>
                                <div className="flex items-center text-sm text-gray-600">
                                    <Users className="w-4 h-4 text-primary-600 mr-3" />
                                    12 people viewed this week
                                </div>
                                <div className="flex items-center text-sm text-gray-600">
                                    <Star className="w-4 h-4 text-primary-600 mr-3" />
                                    Premium listing
                                </div>
                                <div className="flex items-center text-sm text-gray-600">
                                    <Clock className="w-4 h-4 text-primary-600 mr-3" />
                                    Quick response guaranteed
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
