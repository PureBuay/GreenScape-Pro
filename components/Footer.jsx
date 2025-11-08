'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  Facebook, 
  Instagram, 
  Twitter, 
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Send,
  Leaf,
  CheckCircle2,
  ArrowRight,
  Clock,
  Award
} from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState({ message: '', type: '' });

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setNewsletterStatus({ message: 'Please enter a valid email address', type: 'error' });
      return;
    }

    // Log newsletter signup (frontend only)
    console.log('Newsletter signup:', email);
    setNewsletterStatus({ message: 'Thank you for subscribing!', type: 'success' });
    setEmail('');

    // Clear status after 3 seconds
    setTimeout(() => setNewsletterStatus({ message: '', type: '' }), 3000);
  };

  const footerLinks = {
    services: [
      { label: 'Landscape Design', href: '/services' },
      { label: 'Hardscaping & Patios', href: '/services' },
      { label: 'Garden Maintenance', href: '/services' },
      { label: 'Irrigation Systems', href: '/services' },
      { label: 'Outdoor Lighting', href: '/services' },
    ],
    company: [
      { label: 'About Us', href: '/about' },
      { label: 'Our Projects', href: '/projects' },
      { label: 'Contact Us', href: '/contact' },
      { label: 'Careers', href: '#' },
    ],
    resources: [
      { label: 'Blog', href: '#' },
      { label: 'FAQs', href: '/contact' },
      { label: 'Design Gallery', href: '/projects' },
      { label: 'Maintenance Tips', href: '#' },
    ],
    legal: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
      { label: 'Cookie Policy', href: '#' },
    ],
  };

  const socialLinks = [
    { 
      label: 'Facebook', 
      href: 'https://facebook.com/greenscapespro', 
      icon: Facebook,
      color: 'hover:bg-blue-600'
    },
    { 
      label: 'Instagram', 
      href: 'https://instagram.com/greenscapespro', 
      icon: Instagram,
      color: 'hover:bg-pink-600'
    },
    { 
      label: 'Twitter', 
      href: 'https://twitter.com/greenscapespro', 
      icon: Twitter,
      color: 'hover:bg-sky-500'
    },
    { 
      label: 'LinkedIn', 
      href: 'https://linkedin.com/company/greenscapespro', 
      icon: Linkedin,
      color: 'hover:bg-blue-700'
    },
  ];

  const trustBadges = [
    { icon: Award, text: 'Licensed & Insured' },
    { icon: CheckCircle2, text: '15+ Years Experience' },
    { icon: Leaf, text: 'Eco-Friendly Practices' },
  ];

  return (
    <footer className="bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 text-white">
      {/* Main Footer Content */}
      <div className="w-full px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-12 sm:py-16 lg:py-20">
        {/* Top Section - Newsletter & CTA */}
        <div className="mb-12 sm:mb-16 pb-12 sm:pb-16 border-b border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Newsletter */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-2xl sm:text-3xl font-display font-bold">
                    Stay Updated
                  </h3>
                  <p className="text-sm sm:text-base text-gray-400">
                    Get landscaping tips & exclusive offers
                  </p>
                </div>
              </div>
              
              <form onSubmit={handleNewsletterSubmit} className="mt-4">
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="flex-1">
                    <label htmlFor="newsletter-email" className="sr-only">
                      Email address for newsletter
                    </label>
                    <input
                      type="email"
                      id="newsletter-email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="w-full px-4 py-3 sm:py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="group px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary rounded-xl font-semibold transition-all duration-300 hover:shadow-xl hover:scale-105 flex items-center justify-center gap-2"
                  >
                    <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    <span className="hidden sm:inline">Subscribe</span>
                  </button>
                </div>
                {newsletterStatus.message && (
                  <p className={`text-sm mt-3 flex items-center gap-2 ${
                    newsletterStatus.type === 'error' ? 'text-red-400' : 'text-green-400'
                  }`}>
                    {newsletterStatus.type === 'success' && <CheckCircle2 className="w-4 h-4" />}
                    {newsletterStatus.message}
                  </p>
                )}
              </form>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {trustBadges.map((badge, index) => {
                const Icon = badge.icon;
                return (
                  <div
                    key={index}
                    className="flex flex-col items-center text-center p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                  >
                    <div className="w-10 h-10 bg-accent/20 rounded-full flex items-center justify-center mb-3">
                      <Icon className="w-5 h-5 text-accent" />
                    </div>
                    <p className="text-sm font-semibold">{badge.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-12 mb-12">
          {/* Company Info */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Leaf className="w-8 h-8 text-primary" />
              <h3 className="text-2xl sm:text-3xl font-display font-bold">
                GreenScapes Pro
              </h3>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Creating beautiful, sustainable landscapes since 2008. Transform your outdoor space with expert design and maintenance.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <a 
                href="tel:+15035550123" 
                className="flex items-center gap-3 text-gray-300 hover:text-primary transition-colors group"
              >
                <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <span>(503) 555-0123</span>
              </a>
              
              <a 
                href="mailto:info@greenscapespro.com" 
                className="flex items-center gap-3 text-gray-300 hover:text-primary transition-colors group"
              >
                <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <span className="text-sm sm:text-base break-all">info@greenscapespro.com</span>
              </a>
              
              <div className="flex items-start gap-3 text-gray-300">
                <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <address className="not-italic text-sm sm:text-base">
                  123 Garden Lane<br />
                  Portland, OR 97201
                </address>
              </div>

              <div className="flex items-center gap-3 text-gray-300">
                <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="text-sm">
                  <p>Mon-Fri: 8AM-6PM</p>
                  <p>Sat: 9AM-3PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-primary transition-colors inline-flex items-center gap-2 group"
                  >
                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -ml-6 group-hover:ml-0 transition-all" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-primary transition-colors inline-flex items-center gap-2 group"
                  >
                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -ml-6 group-hover:ml-0 transition-all" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-primary transition-colors inline-flex items-center gap-2 group"
                  >
                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -ml-6 group-hover:ml-0 transition-all" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Social Media Links */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <p className="text-gray-400 font-semibold">Follow Us:</p>
              <div className="flex gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-11 h-11 bg-white/10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 ${social.color} group`}
                      aria-label={social.label}
                    >
                      <Icon className="w-5 h-5 group-hover:scale-110 transition-transform" strokeWidth={2} />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Legal Links */}
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-gray-400">
              {footerLinks.legal.map((link, index) => (
                <span key={link.label} className="flex items-center gap-4">
                  <Link
                    href={link.href}
                    className="hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                  {index < footerLinks.legal.length - 1 && (
                    <span className="text-gray-600">|</span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 bg-black/20">
        <div className="w-full px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-400">
            <p className="text-center sm:text-left">
              &copy; {new Date().getFullYear()} GreenScapes Pro. All rights reserved.
            </p>
            <p className="text-center sm:text-right flex items-center gap-2">
              <span>Designed with</span>
              <Leaf className="w-4 h-4 text-green-500" />
              <span>in Portland, OR</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
