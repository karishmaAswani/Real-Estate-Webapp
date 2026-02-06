import PropertyDetailClient from '@/components/PropertyDetailClient'

// Mock data for static generation
const properties = [
  { id: '1', title: "Modern Downtown Apartment", location: "Downtown, City Center", price: "$450,000", beds: 2, baths: 2, sqft: 1200, rating: 4.8, image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=500&h=300&fit=crop" },
  { id: '2', title: "Luxury Family Villa", location: "Suburban Heights", price: "$850,000", beds: 4, baths: 3, sqft: 2800, rating: 4.9, image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=500&h=300&fit=crop" },
  { id: '3', title: "Cozy Studio Loft", location: "Arts District", price: "$280,000", beds: 1, baths: 1, sqft: 750, rating: 4.6, image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=500&h=300&fit=crop" },
  { id: '4', title: "Waterfront Penthouse", location: "Harbor View", price: "$1,200,000", beds: 3, baths: 2, sqft: 2000, rating: 5.0, image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=500&h=300&fit=crop" },
  { id: '5', title: "Garden Townhouse", location: "Green Meadows", price: "$650,000", beds: 3, baths: 2, sqft: 1800, rating: 4.7, image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=500&h=300&fit=crop" },
  { id: '6', title: "Mountain Cabin Retreat", location: "Alpine Valley", price: "$420,000", beds: 2, baths: 1, sqft: 1100, rating: 4.5, image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=500&h=300&fit=crop" },
  { id: '7', title: "Urban Loft Space", location: "Industrial District", price: "$380,000", beds: 1, baths: 1, sqft: 900, rating: 4.4, image: "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=500&h=300&fit=crop" },
  { id: '8', title: "Beachfront Condo", location: "Ocean Drive", price: "$780,000", beds: 2, baths: 2, sqft: 1400, rating: 4.9, image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=500&h=300&fit=crop" }
]

export function generateStaticParams() {
  return properties.map((p) => ({
    id: p.id,
  }))
}

export default function PropertyDetailPage({ params }: { params: { id: string } }) {
  // Find the property based on ID
  const baseProperty = properties.find(p => p.id === params.id) || properties[0]

  // Extend with details needed by the client component
  const property = {
    ...baseProperty,
    originalPrice: baseProperty.id === '2' ? "$900,000" : undefined,
    lotSize: "0.5 acres",
    yearBuilt: 2020,
    propertyType: "Villa",
    status: "For Sale",
    description: "This stunning property offers the perfect blend of modern comfort and elegant design. Located in a premium neighborhood, it features high-end finishes, smart home technology, and breathtaking views. The open-concept living area flows seamlessly into the gourmet kitchen, creating the perfect space for entertaining.",
    features: [
      "Smart Home Technology",
      "Hardwood Floors",
      "Granite Countertops",
      "Stainless Steel Appliances",
      "Walk-in Closets",
      "Fireplace",
      "Patio/Deck",
      "Garage (2 cars)",
      "Central Air",
      "Security System"
    ],
    images: [
      baseProperty.image,
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&h=600&fit=crop"
    ],
    agent: {
      name: "Sarah Johnson",
      role: "Senior Real Estate Agent",
      phone: "+1 (555) 123-4567",
      email: "sarah.johnson@realestate.com",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face",
      rating: 4.9,
      propertiesSold: 45
    }
  }

  return <PropertyDetailClient property={property} />
}
