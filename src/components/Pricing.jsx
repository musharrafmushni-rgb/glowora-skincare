const pricingData = [
  {
    id: 1,
    title: 'Manicure',
    desc: 'Express Manicure (60 Minutes)',
    price: 'Rs 4300/-',
  },
  {
    id: 2,
    title: 'Pedicure',
    desc: 'Express Pedicure',
    price: 'Rs 5000/-',
  },
  {
    id: 3,
    title: 'Lash Extensions',
    desc: 'Volume Set / Mink Set',
    price: 'Rs 15000/-',
  },
  {
    id: 4,
    title: 'Nails Enhancements',
    desc: 'Acrylic on Natural Nails',
    price: 'Rs 6000/-',
  },
  {
    id: 5,
    title: 'Facials',
    desc: 'Clean-up - 45 minutes',
    price: 'Rs 12000/-',
  },
  {
    id: 6,
    title: 'Scalp and Hair Treatment',
    desc: 'Shiroabhyanga - Ayurvedic Hair Oil Treatment - 30 min',
    price: 'Rs 7000/-',
  },
  {
    id: 7,
    title: 'Hydrafacial',
    desc: 'Signature HydraFacial 45 minutes',
    price: 'Rs 30000/-',
  },
];

const Pricing = () => {
  return (
    <section
      id="pricing"
      className="relative w-full py-20 md:py-28 bg-cover bg-center bg-no-repeat overflow-hidden"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2000&auto=format&fit=crop')`,
      }}
    >
      {/* Subtle Dark Overlay */}
      <div className="absolute inset-0 bg-black/20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10 flex justify-center lg:justify-end">
        {/* The Pricing Card (White Box positioned on the right side) */}
        <div className="w-full max-w-xl lg:max-w-2xl bg-white rounded-2xl md:rounded-3xl shadow-2xl p-8 sm:p-10 md:p-12 text-gray-900 border border-gray-100/60">
          
          {/* Header */}
          <div className="mb-6 md:mb-8 pb-4 border-b border-gray-100">
            <span className="text-xs font-semibold tracking-[0.25em] text-[#F29C8F] uppercase block mb-1">
              Menu & Rates
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-gray-900 font-normal tracking-tight">
              Price Plans
            </h2>
          </div>

          {/* List of Services */}
          <div className="divide-y divide-gray-100">
            {pricingData.map((item) => (
              <div key={item.id} className="py-4 first:pt-0 last:pb-4 group">
                {/* Service Title */}
                <h3 className="font-serif text-xl sm:text-2xl text-gray-900 font-normal mb-1.5 group-hover:text-[#F29C8F] transition-colors duration-200">
                  {item.title}
                </h3>

                {/* Description + Price Tag Row */}
                <div className="flex items-center justify-between gap-4">
                  <p className="text-gray-600 text-xs sm:text-sm font-light leading-relaxed">
                    {item.desc}
                  </p>
                  <span className="inline-block bg-[#F29C8F] text-white text-xs sm:text-sm font-medium rounded-md px-3 py-1 whitespace-nowrap shadow-sm tracking-wide">
                    {item.price}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Footer Link */}
          <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
            <a
              href="#view-all"
              className="inline-flex items-center gap-1.5 text-[#F29C8F] font-bold text-base tracking-wide hover:underline transition-all"
            >
              <span>View All</span>
              <span className="text-lg leading-none">→</span>
            </a>
            <span className="text-xs text-gray-400 font-light hidden sm:inline">
              *Taxes included • Custom bridal packages available
            </span>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Pricing;
