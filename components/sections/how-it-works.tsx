// src/components/sections/how-it-works.tsx
'use client';

import Image from "next/image";

const steps = [
  {
    number: "01",
    title: "Match with one of our talented designers and get inspired.",
    description:
      "Take a style quiz to help us get to know you a little bit better, then choose your interior designer from our personalized recommendations. With over 10 years of experience and nearly 1 million designs, our expert team will help you turn your vision into reality.",
    image: "/banner.jpg",
  },
  {
    number: "02",
    title: "Partner with your designer to create a home you love.",
    description:
      "Great design doesn't happen alone. Let your designer guide you to solutions that meet your functional needs and products that suit your unique style. See it come to life with a 3D rendering of the design in your actual space.",
    image: "/banner3.jpg",
  },
  {
    number: "03",
    title: "Shop exclusive deals, and bring your design home with ease.",
    description:
      "Access the best prices on your favorite home brands, get exclusive discounts, and shop everything you need for your space in a single, streamlined checkout. The result? Even better than your dreams.",
    image: "/banner2.jpg",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 bg-white mt-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-10">
          <h2 className="text-lg font-semibold text-gray-500 tracking-wide uppercase">
            How Modern Home Works
          </h2>
        </div>

        {/* Mobile Layout - Images below text, centered numbers */}
        <div className="lg:hidden space-y-16"> {/* Increased spacing between rows */}
          {steps.map((step) => (
            <div key={step.number} className="flex flex-col">
              {/* Number - Centered for mobile */}
              <div className="mb-6 flex justify-center">
                <div className="text-3xl font-bold text-gray-900">
                  {step.number}
                </div>
              </div>

              {/* Text Content */}
              <div className="text-center mb-4">
                <h3 className="text-2xl font-bold text-gray-900 leading-snug mb-2">
                  {step.title}
                </h3>
                <p className="font-light text-gray-600 text-lg leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Image - Below text on mobile */}
              <div className="w-full overflow-hidden">
                <div className="aspect-video bg-gray-200 flex items-center justify-center">
                  <Image
                    src={step.image}
                    alt={`Step ${step.number}`}
                    className="w-full h-full object-cover"
                    width={400}
                    height={600}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Layout - Maintains original structure with more spacing */}
        <div className="hidden lg:grid grid-cols-12 gap-12 py-20 space-y-28"> {/* Added space-y-32 for row spacing */}
          {/* Numbers */}
          <div className="col-span-1 space-y-28"> {/* Increased spacing */}
            {steps.map((step) => (
              <div key={step.number} className="h-64 flex items-start"> {/* Increased height */}
                <div className="text-3xl font-bold text-gray-900">
                  {step.number}
                </div>
              </div>
            ))}
          </div>

          {/* Text */}
          <div className="col-span-6 space-y-28"> {/* Increased spacing */}
            {steps.map((step) => (
              <div key={step.number} className="h-64"> {/* Increased height */}
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 leading-snug">
                  {step.title}
                </h3>
                <p className="mt-2 font-light text-gray-600 text-lg leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          {/* Images */}
          <div className="col-span-5 space-y-28"> {/* Increased spacing */}
            {steps.map((step) => (
              <div
                key={step.number}
                className="h-64 overflow-hidden" 
              >
                <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                  <Image
                    src={step.image}
                    alt={`Step ${step.number}`}
                    className="w-full h-full object-cover"
                    width={400}
                    height={600}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}