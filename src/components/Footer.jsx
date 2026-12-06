import { useState } from 'react';
import { FiArrowRight } from 'react-icons/fi';
import { FaFacebookF, FaInstagram, FaTiktok } from 'react-icons/fa';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 4000);
  };

  const exploreLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Pricing', href: '#pricing' },
  ];

  const serviceLinks = [
    { name: 'Hair', href: '#services' },
    { name: 'Skin', href: '#services' },
    { name: 'Nails', href: '#services' },
    { name: 'Bridal', href: '#services' },
  ];

  const socialLinks = [
    { name: 'Facebook', icon: FaFacebookF, href: 'https://facebook.com' },
    { name: 'Instagram', icon: FaInstagram, href: 'https://instagram.com' },
    { name: 'TikTok', icon: FaTiktok, href: 'https://tiktok.com' },
  ];

  return (
    <footer className="bg-[#1F1215] text-gray-300 pt-20 pb-10 px-6 md:px-12 relative overflow-hidden">
      {/* Subtle Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[36rem] h-32 bg-[#F29C8F]/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* 4-Column Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-16">
          
          {/* Col 1: Brand */}
          <div className="space-y-5">
            <a href="#" className="inline-block">
              <span className="font-serif italic text-3xl sm:text-4xl text-white tracking-wider">
                Glowora
              </span>
            </a>
            <p className="text-sm text-gray-400 font-light leading-relaxed max-w-xs">
              Elevating your natural beauty with premium care.
            </p>
            <div className="flex items-center gap-3 pt-2">
              {socialLinks.map((social) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="w-10 h-10 rounded-full border border-white/25 flex items-center justify-center text-white hover:border-[#F29C8F] hover:text-[#F29C8F] hover:scale-105 transition-all duration-300"
                  >
                    <IconComponent className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Col 2: Explore */}
          <div className="space-y-5">
            <h3 className="font-serif text-xl text-white tracking-wide">
              Explore
            </h3>
            <ul className="space-y-3 text-sm font-light">
              {exploreLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="inline-block text-gray-400 hover:text-[#F29C8F] hover:translate-x-1 transition-all duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Services */}
          <div className="space-y-5">
            <h3 className="font-serif text-xl text-white tracking-wide">
              Services
            </h3>
            <ul className="space-y-3 text-sm font-light">
              {serviceLinks.map((service) => (
                <li key={service.name}>
                  <a
                    href={service.href}
                    className="inline-block text-gray-400 hover:text-[#F29C8F] hover:translate-x-1 transition-all duration-200"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div className="space-y-5">
            <h3 className="font-serif text-xl text-white tracking-wide">
              Newsletter
            </h3>
            <p className="text-sm text-gray-400 font-light">
              Join our inner circle.
            </p>
            <form onSubmit={handleSubscribe} className="relative pt-1">
              <div className="flex items-center border-b border-white/30 focus-within:border-[#F29C8F] transition-colors pb-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  aria-label="Email address for newsletter"
                  className="w-full bg-transparent text-sm text-white placeholder-gray-500 focus:outline-none pr-3"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="text-white hover:text-[#F29C8F] hover:translate-x-1 transition-all duration-200 p-1 focus:outline-none"
                >
                  <FiArrowRight className="w-5 h-5" />
                </button>
              </div>
              {subscribed && (
                <p className="text-xs text-[#F29C8F] mt-2.5">
                  Welcome to the Glowora inner circle.
                </p>
              )}
            </form>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500 font-sans">
          <p>© 2024 Glowora Salon. All rights reserved.</p>
          <p className="tracking-wider uppercase text-[11px] text-gray-500">
            Colombo • Polonnaruwa
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
