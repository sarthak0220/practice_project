import {Link} from 'react-router';

export function HeroSection() {
  return (
    <>
      {/* Hero */}
      <section className="relative w-full px-2 sm:px-3 pt-2">
        {/* Rounded image container */}
        <div className="relative w-full h-[75vh] sm:h-[85vh] min-h-[450px] sm:min-h-[600px] rounded-2xl sm:rounded-3xl overflow-hidden">
          {/* Background Image */}
          <img
            src="/hero-bg.jpg"
            alt="Copper cookware collection"
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-black/25 sm:bg-black/20" />

          {/* Content Overlay */}
          <div className="relative h-full flex flex-col justify-between p-5 sm:p-8 lg:p-12">
            {/* Top section */}
            <div className="flex justify-between items-start">
              {/* Tagline */}
              <p className="text-white/80 text-xs sm:text-sm tracking-wide">
                #1 supplier in the world
              </p>

              {/* Floating Card - desktop only */}
              <div className="hidden lg:block absolute top-28 right-53">
                <div className="bg-gray-900/80 backdrop-blur-md rounded-2xl p-3 w-52">
                  <div className="rounded-xl overflow-hidden h-24 bg-gray-800">
                    <img
                      src="/hero-card.jpg"
                      alt="Hand-hammered copper pan"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex items-center mt-3 px-1">
                    <Link
                      to="/collections"
                      className="flex items-center gap-2 group"
                    >
                      <span className="w-7 h-7 rounded-full border border-white/30 flex items-center justify-center group-hover:bg-copper group-hover:border-copper transition-colors">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth={2}
                          stroke="white"
                          className="w-3 h-3"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25"
                          />
                        </svg>
                      </span>
                      <span className="text-white text-xs leading-tight">
                        Explore Hand-
                        <br />
                        Hammered Artistry
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Heading */}
            <div className="absolute left-5 sm:left-8 lg:left-12 top-[55%] sm:top-[50%] -translate-y-1/2">
              <h1 className="text-white font-serif text-3xl sm:text-5xl md:text-6xl lg:text-[6.5rem] leading-[1.05] max-w-4xl">
                Timeless Copper
                <br />
                Craft for Your Home
              </h1>
            </div>

            {/* Bottom section */}
            <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 sm:gap-0">
              {/* CTA links */}
              <div className="flex items-center gap-4 sm:gap-6">
                <Link
                  to="/pages/contact"
                  className="flex items-center gap-2 text-white/90 text-xs sm:text-sm hover:text-white transition-colors group"
                >
                  Get in touch
                  <span className="w-5 h-5 rounded-full border border-white/40 flex items-center justify-center group-hover:border-white transition-colors">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                      className="w-2.5 h-2.5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25"
                      />
                    </svg>
                  </span>
                </Link>
                <Link
                  to="/collections"
                  className="flex items-center gap-2 text-white/90 text-xs sm:text-sm hover:text-white transition-colors group"
                >
                  Our services
                  <span className="w-5 h-5 rounded-full border border-white/40 flex items-center justify-center group-hover:border-white transition-colors">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                      className="w-2.5 h-2.5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25"
                      />
                    </svg>
                  </span>
                </Link>
              </div>

              {/* Features Strip - bottom right, sits inside rounded container */}
              <div className="hidden md:block">
                <div className="bg-white rounded-tl-2xl rounded-br-2xl sm:rounded-br-3xl px-6 lg:px-8 py-5 grid grid-cols-3 gap-5 lg:gap-7 max-w-lg -mb-5 sm:-mb-8 lg:-mb-12 -mr-5 sm:-mr-8 lg:-mr-12">
                  <FeatureItem
                    title={<>Natural<br />Hygiene</>}
                    description="Copper surfaces self-disinfect, naturally eliminating bacteria and viruses on contact."
                  />
                  <FeatureItem
                    title={<>Superior<br />Conductivity</>}
                    description="Provides even heat distribution for gourmet results and precise temperature control."
                  />
                  <FeatureItem
                    title={<>Timeless<br />Endurance</>}
                    description="Built to last generations, developing a unique, beautiful patina over time."
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Strip - Mobile (shown below hero) */}
      <section className="md:hidden bg-white px-4 py-6">
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-gray-50 rounded-xl p-3 text-center">
            <span className="text-xl block mb-1">🛡️</span>
            <h3 className="font-bold text-[10px] uppercase tracking-wider text-gray-900 mb-1">Natural Hygiene</h3>
            <p className="text-[9px] text-gray-500 leading-tight">Eliminates bacteria on contact</p>
          </div>
          <div className="bg-gray-50 rounded-xl p-3 text-center">
            <span className="text-xl block mb-1">🔥</span>
            <h3 className="font-bold text-[10px] uppercase tracking-wider text-gray-900 mb-1">Superior Heat</h3>
            <p className="text-[9px] text-gray-500 leading-tight">Even distribution and control</p>
          </div>
          <div className="bg-gray-50 rounded-xl p-3 text-center">
            <span className="text-xl block mb-1">⏳</span>
            <h3 className="font-bold text-[10px] uppercase tracking-wider text-gray-900 mb-1">Lasts Forever</h3>
            <p className="text-[9px] text-gray-500 leading-tight">Beautiful patina over time</p>
          </div>
        </div>
      </section>
    </>
  );
}

function FeatureItem({
  title,
  description,
}: {
  title: React.ReactNode;
  description: string;
}) {
  return (
    <div>
      <h3 className="font-bold text-xs uppercase tracking-wider text-gray-900 mb-2">
        {title}
      </h3>
      <p className="text-[11px] sm:text-xs text-gray-600 leading-relaxed">
        {description}
      </p>
    </div>
  );
}
