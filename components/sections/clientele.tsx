'use client';

import { useState } from 'react';
import Image from 'next/image';

const clients = [
  {
    id: 1,
    name: 'Sarah Johnson',
    company: 'TechVision Inc.',
    testimonial: 'Modern Home Interiors transformed our corporate office into an inspiring space that perfectly reflects our brand identity. The team was professional and delivered beyond our expectations.',
    project: 'Corporate Office Design',
    image: '/dining.jpg',
    rating: 5
  },
  {
    id: 2,
    name: 'Michael Chen',
    company: 'Luxury Estates',
    testimonial: 'The interior design for our premium property listings has significantly increased buyer interest. Their ability to create aspirational yet livable spaces is remarkable.',
    project: 'Luxury Home Staging',
    image: '/bedroom.jpg',
    rating: 5
  },
  {
    id: 3,
    name: 'Jessica Williams',
    company: 'Williams Residence',
    testimonial: 'I was hesitant about hiring designers, but Modern Home made the process effortless. They understood my style and created a home that feels truly personalized.',
    project: 'Residential Interior',
    image: '/bed.jpg',
    rating: 5
  },
  {
    id: 4,
    name: 'Robert Kim',
    company: 'Elegant Hotels Group',
    testimonial: 'The lobby redesign has received countless compliments from guests. The space now embodies luxury and comfort, exactly what we wanted to convey.',
    project: 'Hotel Lobby Design',
    image: '/chair.jpg',
    rating: 5
  }
];

const logos = [
  { id: 1, name: 'TechVision Inc.', logo: '/logo-techvision.png' },
  { id: 2, name: 'Luxury Estates', logo: '/logo-luxuryestates.png' },
  { id: 3, name: 'Elegant Hotels', logo: '/logo-eleganthotels.png' },
  { id: 4, name: 'Urban Living', logo: '/logo-urbanliving.png' },
  { id: 5, name: 'Prime Properties', logo: '/logo-primeproperties.png' },
  { id: 6, name: 'Creative Spaces', logo: '/logo-creativespaces.png' }
];

export default function Clientele() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Trusted by Industry Leaders
          </h3>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We&apos;ve had the privilege of working with amazing clients across various industries
          </p>
        </div>

        {/* Client Logos Grid */}
        <div className="mb-20">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
            {logos.map((logo) => (
              <div key={logo.id} className="flex justify-center">
                <div className="h-16 w-32 bg-gray-200 rounded-lg flex items-center justify-center opacity-70 hover:opacity-100 transition-opacity duration-300">
                  <span className="text-gray-500 text-sm font-medium">{logo.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials Section */}
        <div className="bg-white overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Testimonial Content */}
            <div className="p-8 md:p-12 lg:p-16">
              <div className="flex items-center mb-6">
                <div className="flex text-yellow-400">
                  {'★'.repeat(clients[activeTestimonial].rating)}
                </div>
                <span className="ml-2 text-sm text-gray-600">5.0 Rating</span>
              </div>
              
              <blockquote className="text-2xl md:text-3xl font-light text-gray-900 leading-tight mb-8">
                &quot;{clients[activeTestimonial].testimonial}&quot;
              </blockquote>
              
              <div className="mb-2">
                <span className="inline-block bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">
                  {clients[activeTestimonial].project}
                </span>
              </div>
              
              <div>
                <p className="text-lg font-semibold text-gray-900">
                  {clients[activeTestimonial].name}
                </p>
                <p className="text-gray-600">
                  {clients[activeTestimonial].company}
                </p>
              </div>

              {/* Testimonial Navigation */}
              <div className="flex mt-8 space-x-3">
                {clients.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveTestimonial(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === activeTestimonial
                        ? 'bg-blue-600 scale-125'
                        : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                    aria-label={`View testimonial from ${clients[index].name}`}
                  />
                ))}
              </div>
            </div>

            {/* Client Image */}
            <div className="relative lg:order-last">
              <div className="aspect-square bg-gray-200 relative">
                <Image 
                  src={clients[activeTestimonial].image} 
                  alt={`${clients[activeTestimonial].name}'s ${clients[activeTestimonial].project}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}