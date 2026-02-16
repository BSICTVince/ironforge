import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Instagram, Facebook, Youtube } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0F0F11] border-t border-white/5" data-testid="footer">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-[#E62429] flex items-center justify-center transform -skew-x-6">
                <span className="font-heading font-black text-white text-xl transform skew-x-6">I</span>
              </div>
              <span className="font-heading font-bold text-xl tracking-tight text-white">
                IRON<span className="text-[#E62429]">FORGE</span>
              </span>
            </Link>
            <p className="text-[#A1A1AA] text-sm leading-relaxed">
              Transform your body, elevate your mind. Professional fitness coaching and personalized workout programs to help you achieve your goals.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-white uppercase tracking-widest mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {['Home', 'About', 'Programs', 'Gallery', 'Contact'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                    className="text-[#A1A1AA] hover:text-[#E62429] transition-colors text-sm"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading font-bold text-white uppercase tracking-widest mb-6">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-[#E62429] mt-1 flex-shrink-0" />
                <span className="text-[#A1A1AA] text-sm">
                  456 Fitness Boulevard,<br />
                  Los Angeles, CA 90028
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-[#E62429] flex-shrink-0" />
                <a href="tel:+13105551234" className="text-[#A1A1AA] hover:text-white text-sm transition-colors">
                  +1 (310) 555-1234
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-[#E62429] flex-shrink-0" />
                <a href="mailto:coach@ironforge.fit" className="text-[#A1A1AA] hover:text-white text-sm transition-colors">
                  coach@ironforge.fit
                </a>
              </li>
            </ul>
          </div>

          {/* Social & Newsletter */}
          <div>
            <h4 className="font-heading font-bold text-white uppercase tracking-widest mb-6">
              Follow Us
            </h4>
            <div className="flex gap-4 mb-8">
              {[
                { icon: Instagram, href: '#', label: 'Instagram' },
                { icon: Facebook, href: '#', label: 'Facebook' },
                { icon: Youtube, href: '#', label: 'Youtube' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  className="w-10 h-10 bg-[#161618] border border-white/10 hover:border-[#E62429] flex items-center justify-center transition-colors"
                  aria-label={label}
                  data-testid={`social-${label.toLowerCase()}`}
                >
                  <Icon size={18} className="text-white" />
                </a>
              ))}
            </div>
            <p className="text-[#52525B] text-xs">
              Get free workout tips
            </p>
            <div className="flex mt-3">
              <input
                type="email"
                placeholder="Your email"
                className="form-input text-sm flex-1 py-2"
                data-testid="footer-email-input"
              />
              <button
                className="bg-[#E62429] hover:bg-[#C41E23] text-white px-4 text-sm font-semibold transition-colors"
                data-testid="footer-subscribe-btn"
              >
                GO
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#52525B] text-sm">
            &copy; {currentYear} IronForge Fitness. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-[#52525B] hover:text-white text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-[#52525B] hover:text-white text-sm transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
