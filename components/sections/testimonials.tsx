// src/components/sections/testimonials.tsx
const testimonials = [
    {
      name: 'Sarah Johnson',
      location: 'New York, NY',
      text: 'Modern Home Interiors completely transformed our living space. The designer understood our style perfectly and delivered beyond our expectations.',
      rating: 5,
    },
    {
      name: 'Michael Chen',
      location: 'San Francisco, CA',
      text: 'The process was seamless from start to finish. I love how my home turned out and get compliments all the time!',
      rating: 5,
    },
    {
      name: 'Jessica Williams',
      location: 'Austin, TX',
      text: 'Working with my designer was such a pleasure. She helped me make decisions I would have struggled with on my own.',
      rating: 5,
    },
  ];
  
  export default function Testimonials() {
    return (
      <section className="py-16 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">What Our Clients Say</h2>
            <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
              Don&apos;t just take our word for it - hear from our satisfied clients
            </p>
          </div>
  
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md">
                <div className="flex text-yellow-400 mb-4">
                  {'★'.repeat(testimonial.rating)}
                </div>
                <p className="text-gray-700 italic">&quot;{testimonial.text}&quot;</p>
                <div className="mt-6 pt-4 border-t border-gray-100">
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-gray-600 text-sm">{testimonial.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }