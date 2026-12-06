import { useState } from 'react';
import { FiMapPin, FiPhone, FiMail, FiClock, FiSend, FiCheckCircle } from 'react-icons/fi';

const contactDetails = [
  {
    id: 'location',
    icon: FiMapPin,
    label: 'Visit Our Sanctuary',
    value: 'No. 24, New Town Road, Polonnaruwa 06',
    subValue: 'Colombo Flagship Lounge • Cinnamon Gardens',
  },
  {
    id: 'phone',
    icon: FiPhone,
    label: 'Call Concierge',
    value: '+94 77 000 0000',
    subValue: 'Direct bookings & bridal consultations',
    href: 'tel:+94770000000',
  },
  {
    id: 'email',
    icon: FiMail,
    label: 'Email Us',
    value: 'concierge@glowora.lk',
    subValue: 'Replies within 2 business hours',
    href: 'mailto:concierge@glowora.lk',
  },
  {
    id: 'hours',
    icon: FiClock,
    label: 'Salon Hours',
    value: 'Mon – Sun: 9:00 AM – 8:00 PM',
    subValue: 'Private bridal appointments available early',
  },
];

const Contact = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [isSent, setIsSent] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSent(true);
    setFormState({ name: '', email: '', phone: '', message: '' });
    setTimeout(() => setIsSent(false), 4000);
  };

  return (
    <section
      id="contact"
      className="relative w-full py-24 lg:py-32 px-6 md:px-12 bg-[#FAF7F2] text-gray-900 overflow-hidden"
    >
      {/* Subtle Watercolor / Glow Backdrop Accents */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#F29C8F]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[28rem] h-[28rem] bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Subtle Abstract Botanical Line Art SVG (Low Opacity) */}
      <div className="absolute top-10 right-10 opacity-[0.07] text-[#D85A7F] pointer-events-none hidden md:block">
        <svg className="w-72 h-72" viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M100 185 C100 130, 100 75, 100 20" />
          <path d="M100 140 C65 130, 40 100, 45 70 C75 75, 95 105, 100 140 Z" />
          <path d="M100 115 C135 105, 160 75, 155 45 C125 50, 105 80, 100 115 Z" />
          <path d="M100 75 C75 65, 60 40, 68 20 C90 28, 98 50, 100 75 Z" />
          <circle cx="100" cy="20" r="5" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* LEFT SIDE: Contact Details (5 Cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="inline-block text-xs font-semibold tracking-[0.3em] uppercase text-[#F29C8F] mb-3">
                Private Concierge
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl text-gray-900 leading-tight tracking-tight">
                Let&apos;s Connect
              </h2>
              <p className="mt-4 text-gray-600 text-base sm:text-lg font-light leading-relaxed">
                Ready for a transformation? Reach out to us or visit our sanctuary.
              </p>
            </div>

            {/* Minimalist Cards with Thin Gold/Salmon Divider Lines */}
            <div className="divide-y divide-[#D4AF37]/25 border-y border-[#D4AF37]/25">
              {contactDetails.map((item) => {
                const IconComponent = item.icon;
                const content = (
                  <div className="flex items-start gap-4 py-5 group">
                    <div className="bg-white shadow-sm p-3 rounded-full text-[#F29C8F] border border-[#F29C8F]/20 group-hover:bg-[#F29C8F] group-hover:text-white transition-all duration-300 flex-shrink-0">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D4AF37] mb-0.5">
                        {item.label}
                      </p>
                      <p className="font-serif text-lg text-gray-900 group-hover:text-[#F29C8F] transition-colors">
                        {item.value}
                      </p>
                      <p className="text-xs text-gray-500 font-light mt-0.5">
                        {item.subValue}
                      </p>
                    </div>
                  </div>
                );

                return item.href ? (
                  <a key={item.id} href={item.href} className="block">
                    {content}
                  </a>
                ) : (
                  <div key={item.id}>{content}</div>
                );
              })}
            </div>
          </div>

          {/* RIGHT SIDE: Glassmorphism Form Card (7 Cols) */}
          <div className="lg:col-span-7">
            <div className="bg-white/80 backdrop-blur-md shadow-xl rounded-3xl p-8 sm:p-10 md:p-12 border border-white">
              <div className="mb-8">
                <h3 className="font-serif text-2xl sm:text-3xl text-gray-900">
                  Send Us a Note
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 font-light mt-1">
                  Share your skincare goals, bridal inquiries, or custom ritual requests.
                </p>
              </div>

              {isSent && (
                <div className="mb-6 p-4 rounded-2xl bg-[#FDF1F0] border border-[#F29C8F]/40 text-gray-800 text-sm flex items-center gap-3">
                  <FiCheckCircle className="w-5 h-5 text-[#F29C8F] flex-shrink-0" />
                  <span>Thank you for reaching out. Our concierge will respond shortly.</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-gray-500 mb-2"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={handleChange}
                      placeholder="Amaya Perera"
                      className="w-full bg-transparent border-b border-gray-300 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#F29C8F] transition-colors"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-gray-500 mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={handleChange}
                      placeholder="amaya@example.com"
                      className="w-full bg-transparent border-b border-gray-300 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#F29C8F] transition-colors"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-gray-500 mb-2"
                  >
                    Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    value={formState.phone}
                    onChange={handleChange}
                    placeholder="+94 77 000 0000"
                    className="w-full bg-transparent border-b border-gray-300 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#F29C8F] transition-colors"
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-gray-500 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="4"
                    required
                    value={formState.message}
                    onChange={handleChange}
                    placeholder="Tell us about the treatment or bridal package you have in mind..."
                    className="w-full bg-transparent border-b border-gray-300 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#F29C8F] transition-colors resize-none"
                  />
                </div>

                {/* Send Message Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2.5 bg-[#F29C8F] hover:bg-[#e58779] text-white font-semibold text-xs sm:text-sm tracking-[0.2em] uppercase px-10 py-4 rounded-full shadow-lg shadow-[#F29C8F]/30 hover:scale-105 active:scale-95 transition-all duration-300"
                  >
                    <span>Send Message</span>
                    <FiSend className="w-4 h-4" />
                  </button>
                </div>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
