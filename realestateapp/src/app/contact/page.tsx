'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, AlertCircle } from 'lucide-react'
import MapEmbed from '@/components/MapEmbed'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })

  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})

  const agents = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Senior Real Estate Agent",
      phone: "+1 (555) 123-4567",
      email: "sarah.johnson@realestate.com",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face"
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Luxury Property Specialist",
      phone: "+1 (555) 987-6543",
      email: "michael.chen@realestate.com",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face"
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      role: "First-Time Home Buyer Expert",
      phone: "+1 (555) 456-7890",
      email: "emily.rodriguez@realestate.com",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face"
    }
  ]

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required'
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required'
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email'
    }
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required'
    if (!formData.subject) newErrors.subject = 'Please select a subject'
    if (!formData.message.trim()) newErrors.message = 'Message is required'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    setFormStatus('submitting')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      if (!res.ok) throw new Error(await res.text())

      setFormStatus('success')
      setFormData({ firstName: '', lastName: '', email: '', phone: '', subject: '', message: '' })
      setTimeout(() => setFormStatus('idle'), 5000)
    } catch (error) {
      setFormStatus('error')
      setTimeout(() => setFormStatus('idle'), 5000)
    }
  }

  const handleAgentContact = (agentId: number, method: 'phone' | 'email') => {
    const agent = agents.find(a => a.id === agentId)
    if (!agent) return

    if (method === 'phone') {
      window.location.href = `tel:${agent.phone}`
    } else if (method === 'email') {
      window.location.href = `mailto:${agent.email}?subject=Real Estate Inquiry`
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Contact Us</h1>
          <p className="text-xl text-gray-600">Get in touch with our expert real estate agents</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <div className="bg-white rounded-lg shadow-sm p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h2>

              {formStatus === 'success' && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                  <span className="text-green-800">Message sent successfully! We'll get back to you soon.</span>
                </div>
              )}
              {formStatus === 'error' && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center">
                  <AlertCircle className="w-5 h-5 text-red-600 mr-3" />
                  <span className="text-red-800">Failed to send message. Please try again.</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">First Name *</label>
                    <input type="text" value={formData.firstName} onChange={(e)=>handleInputChange('firstName', e.target.value)} className={`input-field ${errors.firstName ? 'border-red-500 focus:ring-red-500' : ''}`} placeholder="Enter your first name" />
                    {errors.firstName && (<p className="mt-1 text-sm text-red-600">{errors.firstName}</p>)}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Last Name *</label>
                    <input type="text" value={formData.lastName} onChange={(e)=>handleInputChange('lastName', e.target.value)} className={`input-field ${errors.lastName ? 'border-red-500 focus:ring-red-500' : ''}`} placeholder="Enter your last name" />
                    {errors.lastName && (<p className="mt-1 text-sm text-red-600">{errors.lastName}</p>)}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                  <input type="email" value={formData.email} onChange={(e)=>handleInputChange('email', e.target.value)} className={`input-field ${errors.email ? 'border-red-500 focus:ring-red-500' : ''}`} placeholder="Enter your email" />
                  {errors.email && (<p className="mt-1 text-sm text-red-600">{errors.email}</p>)}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                  <input type="tel" value={formData.phone} onChange={(e)=>handleInputChange('phone', e.target.value)} className={`input-field ${errors.phone ? 'border-red-500 focus:ring-red-500' : ''}`} placeholder="Enter your phone number" />
                  {errors.phone && (<p className="mt-1 text-sm text-red-600">{errors.phone}</p>)}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Subject *</label>
                  <select value={formData.subject} onChange={(e)=>handleInputChange('subject', e.target.value)} className={`input-field ${errors.subject ? 'border-red-500 focus:ring-red-500' : ''}`}>
                    <option value="">Select a subject</option>
                    <option value="property-inquiry">Property Inquiry</option>
                    <option value="schedule-viewing">Schedule Viewing</option>
                    <option value="general-question">General Question</option>
                    <option value="feedback">Feedback</option>
                  </select>
                  {errors.subject && (<p className="mt-1 text-sm text-red-600">{errors.subject}</p>)}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message *</label>
                  <textarea rows={5} value={formData.message} onChange={(e)=>handleInputChange('message', e.target.value)} className={`input-field ${errors.message ? 'border-red-500 focus:ring-red-500' : ''}`} placeholder="Tell us how we can help you..."></textarea>
                  {errors.message && (<p className="mt-1 text-sm text-red-600">{errors.message}</p>)}
                </div>

                <button type="submit" disabled={formStatus === 'submitting'} className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center">
                  {formStatus === 'submitting' ? (<>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>Sending...
                  </>) : (<>
                    <Send className="w-5 h-5 inline mr-2" />Send Message
                  </>)}
                </button>
              </form>
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Office Info */}
            <div className="bg-white rounded-lg shadow-sm p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Office Information
              </h2>
              
              <div className="space-y-4">
                <div className="flex items-start">
                  <MapPin className="w-6 h-6 text-primary-600 mr-3 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Main Office</h3>
                    <p className="text-gray-600">
                    <br />
                    Zone -2, M P Nagar<br />
                    Bhopal, Madhya Pradesh 462011<br />
                    India

                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Phone className="w-6 h-6 text-primary-600 mr-3 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Phone</h3>
                    <a href="tel:+15551234567" className="text-gray-600 hover:text-primary-600 transition-colors">
                      +91-7489838663
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <Mail className="w-6 h-6 text-primary-600 mr-3 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Email</h3>
                    <a href="mailto:karishmaaswani05@gmail.com" className="text-gray-600 hover:text-primary-600 transition-colors">
                    karishmaaswani05@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <Clock className="w-6 h-6 text-primary-600 mr-3 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Office Hours</h3>
                    <p className="text-gray-600">
                      Monday - Friday: 9:00 AM - 6:00 PM<br />
                      Saturday: 10:00 AM - 4:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Our Agents */}
            <div className="bg-white rounded-lg shadow-sm p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Our Expert Agents
              </h2>
              
              <div className="space-y-4">
                {agents.map((agent) => (
                  <div key={agent.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                    <div className="relative w-16 h-16">
                      <Image
                        src={agent.image}
                        alt={agent.name}
                        fill
                        className="object-cover rounded-full"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{agent.name}</h3>
                      <p className="text-sm text-gray-600 mb-2">{agent.role}</p>
                      <div className="flex items-center space-x-3">
                        <button
                          onClick={() => handleAgentContact(agent.id, 'phone')}
                          className="flex items-center text-sm text-primary-600 hover:text-primary-700 transition-colors"
                        >
                          <Phone className="w-4 h-4 mr-1" />
                          Call
                        </button>
                        <button
                          onClick={() => handleAgentContact(agent.id, 'email')}
                          className="flex items-center text-sm text-primary-600 hover:text-primary-700 transition-colors"
                        >
                          <Mail className="w-4 h-4 mr-1" />
                          Email
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-16">
          <div className="bg-white rounded-lg shadow-sm p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Find Our Office</h2>
            <MapEmbed query="Main Office, Zone -2, M P Nagar, Bhopal, Madhya Pradesh 462011, India" />
          </div>
        </div>
      </div>
    </div>
  )
}
