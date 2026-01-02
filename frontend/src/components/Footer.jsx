import React from 'react';
import { Separator } from '../components/ui/separator';
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, Clock } from 'lucide-react';

const iconMap = {
  Facebook,
  Instagram,
  Twitter,
  Youtube
};

const Footer = ({ footerData }) => {
  return (
    <footer className="bg-slate-950 text-white">
      <div className="container mx-auto px-4 py-16 max-w-7xl">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold">
              Night<span className="text-emerald-400">Safari</span>
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Experience the magic of nocturnal wildlife in the world's first night safari park.
            </p>
            
            {/* Social Media */}
            <div className="flex gap-3 pt-4">
              {footerData.social.map((social, index) => {
                const IconComponent = iconMap[social.icon];
                return (
                  <a
                    key={index}
                    href={social.link}
                    className="p-2 bg-slate-800 hover:bg-emerald-600 rounded-full transition-colors"
                    aria-label={social.platform}
                  >
                    {IconComponent && <IconComponent className="h-5 w-5" />}
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-3">
              {footerData.quickLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.link}
                    className="text-slate-400 hover:text-emerald-400 transition-colors text-sm"
                  >
                    {link.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <a href={`mailto:${footerData.contact.email}`} className="text-slate-400 hover:text-emerald-400 transition-colors text-sm">
                  {footerData.contact.email}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <a href={`tel:${footerData.contact.phone}`} className="text-slate-400 hover:text-emerald-400 transition-colors text-sm">
                  {footerData.contact.phone}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span className="text-slate-400 text-sm">{footerData.contact.hours}</span>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Stay Updated</h4>
            <p className="text-slate-400 text-sm">
              Subscribe to receive updates on events, promotions, and special offers.
            </p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Your email"
                className="flex-1 px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm focus:outline-none focus:border-emerald-500 transition-colors"
              />
              <button className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 rounded-lg text-sm font-semibold transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <Separator className="bg-slate-800 mb-8" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-400">
          <p>{footerData.copyright}</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-emerald-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-emerald-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-emerald-400 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
