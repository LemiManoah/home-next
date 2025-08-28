export default function Services() {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
        style={{ backgroundImage: "url('/banner2.jpg')" }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/20 z-10"></div>
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-white mb-6 drop-shadow-md">
          What We Offer
        </h2>
        <div className="flex justify-center">
          <p className="text-lg text-center text-white/90 max-w-2xl mb-8 drop-shadow-sm">
            Get in touch with our interior design team in Mbarara. We&apos;re here to transform your
            spaces into beautiful, functional environments.
          </p>
        </div>

        {/* Cards aligned to right */}
        <div className="flex justify-end">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Card 1 */}
            <div className="relative bg-white/20 backdrop-blur-lg rounded-2xl p-8 w-80 h-96 flex flex-col border border-white/20 shadow-xl overflow-hidden">
              {/* Glass overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-white/10 rounded-2xl backdrop-blur-sm"></div>
              <div className="relative z-10 flex flex-col h-full">
                <h3 className="text-2xl font-bold text-white leading-tight mb-4 drop-shadow-md">
                  Interior<br />Design Services
                </h3>
                <div className="mt-auto text-right">
                  <p className="text-sm text-white/90 mb-2 drop-shadow-sm">
                    Professional interior design
                  </p>
                  <p className="text-sm text-white/90 mb-4 drop-shadow-sm">
                    to elevate your living spaces.
                  </p>
                  <button className="bg-white/20 backdrop-blur-md text-white px-6 py-2 text-sm font-medium hover:bg-white/30 transition-all duration-300 border border-white/30 rounded-lg hover:shadow-lg">
                    Learn More
                  </button>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="relative bg-white/20 backdrop-blur-lg rounded-2xl p-8 w-80 h-96 flex flex-col border border-white/20 shadow-xl overflow-hidden">
              {/* Glass overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-white/10 rounded-2xl backdrop-blur-sm"></div>
              <div className="relative z-10 flex flex-col h-full">
                <h3 className="text-2xl font-bold text-white leading-tight mb-4 drop-shadow-md">
                  Design<br />Material
                </h3>
                <div className="mt-auto text-right">
                  <p className="text-sm text-white/90 mb-2 drop-shadow-sm">
                    Bespoke furniture crafted to
                  </p>
                  <p className="text-sm text-white/90 mb-4 drop-shadow-sm">
                    fit your unique style and needs.
                  </p>
                  <button className="bg-white/20 backdrop-blur-md text-white px-6 py-2 text-sm font-medium hover:bg-white/30 transition-all duration-300 border border-white/30 rounded-lg hover:shadow-lg">
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
