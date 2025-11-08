'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import Button from './Button';
import classNames from '@/lib/classNames';
import { 
  Leaf, 
  Menu, 
  X, 
  Phone,
  ChevronDown
} from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/services', label: 'Services' },
    { href: '/projects', label: 'Projects' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <>
      <header
        className={classNames(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          isScrolled
            ? 'bg-white/98 dark:bg-gray-900/98 backdrop-blur-md shadow-xl'
            : 'bg-white dark:bg-gray-900 shadow-md'
        )}
      >
        <nav className="w-full px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" aria-label="Main navigation">
          <div className="flex items-center justify-between h-14 sm:h-14 lg:h-14">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2 text-xl sm:text-2xl font-display font-bold text-primary transition-all duration-300 hover:scale-105 group"
              aria-label="GreenScapes Pro Home"
            >
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary/10 rounded-full flex items-center justify-center">
                <Leaf className="w-5 h-5 sm:w-6 sm:h-6 group-hover:rotate-12 transition-transform" />
              </div>
              <span className="hidden sm:inline">GreenScapes Pro</span>
              <span className="sm:hidden">GSP</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1 xl:gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={classNames(
                    'relative px-4 py-2 font-semibold transition-all duration-300 rounded-lg group',
                    pathname === link.href
                      ? 'text-primary'
                      : 'text-text dark:text-gray-300 hover:text-primary hover:bg-primary/5'
                  )}
                >
                  {link.label}
                  {pathname === link.href && (
                    <motion.span
                      layoutId="activeLink"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </Link>
              ))}
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center gap-3 sm:gap-4">
              {/* Phone Number - Desktop Only */}
              <a
                href="tel:+15035550123"
                className="hidden xl:flex items-center gap-2 px-4 py-2 rounded-lg font-semibold text-text dark:text-gray-300 hover:bg-primary/10 transition-all duration-300 hover:scale-105"
              >
                <Phone className="w-4 h-4" />
                <span className="text-sm">(503) 555-0123</span>
              </a>

              {/* CTA Button - Hidden on Mobile */}
              <div className="hidden lg:block">
                <Button 
                  href="/contact" 
                  variant="primary" 
                  size="sm"
                  className="hover:scale-105 transition-transform shadow-lg hover:shadow-xl"
                >
                  Get a Quote
                </Button>
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-lg text-text dark:text-gray-300 hover:bg-primary/10 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary"
                aria-label="Toggle mobile menu"
                aria-expanded={mobileMenuOpen}
              >
                <AnimatePresence mode="wait">
                  {mobileMenuOpen ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <X className="w-6 h-6" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Menu className="w-6 h-6" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />

            {/* Mobile Menu Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-full sm:w-80 bg-white dark:bg-gray-900 z-50 lg:hidden overflow-y-auto shadow-2xl"
            >
              {/* Mobile Menu Header */}
              <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200 dark:border-gray-800">
                <Link
                  href="/"
                  className="flex items-center gap-2 text-xl font-display font-bold text-primary"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Leaf className="w-6 h-6" />
                  </div>
                  <span>GreenScapes Pro</span>
                </Link>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Mobile Menu Content */}
              <div className="p-4 sm:p-6">
                {/* Navigation Links */}
                <nav className="space-y-2 mb-6">
                  {navLinks.map((link, index) => (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Link
                        href={link.href}
                        className={classNames(
                          'flex items-center justify-between w-full py-3 px-4 rounded-xl font-semibold transition-all duration-300 group',
                          pathname === link.href
                            ? 'bg-primary text-white shadow-lg'
                            : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-text dark:text-gray-300'
                        )}
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <span>{link.label}</span>
                        <ChevronDown className={classNames(
                          'w-5 h-5 -rotate-90 transition-transform',
                          pathname === link.href && 'text-white'
                        )} />
                      </Link>
                    </motion.div>
                  ))}
                </nav>

                {/* Contact Info */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="space-y-4 mb-6 p-4 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20"
                >
                  <h3 className="font-semibold text-sm text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                    Contact Us
                  </h3>
                  <a
                    href="tel:+15035550123"
                    className="flex items-center gap-3 text-text dark:text-gray-300 hover:text-primary transition-colors group"
                  >
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Call us</p>
                      <p className="font-semibold">(503) 555-0123</p>
                    </div>
                  </a>
                </motion.div>

                {/* CTA Button */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  <Button
                    href="/contact"
                    variant="primary"
                    className="w-full justify-center shadow-xl hover:shadow-2xl"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Get a Free Quote
                  </Button>
                </motion.div>

                {/* Business Hours */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-800"
                >
                  <h3 className="font-semibold text-sm text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-3">
                    Business Hours
                  </h3>
                  <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                    <p className="flex justify-between">
                      <span>Mon - Fri</span>
                      <span className="font-semibold text-text dark:text-gray-300">8AM - 6PM</span>
                    </p>
                    <p className="flex justify-between">
                      <span>Saturday</span>
                      <span className="font-semibold text-text dark:text-gray-300">9AM - 3PM</span>
                    </p>
                    <p className="flex justify-between">
                      <span>Sunday</span>
                      <span className="font-semibold text-text dark:text-gray-300">Closed</span>
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Spacer to prevent content jump */}
      <div className="h-14 sm:h-14 lg:h-14" />
    </>
  );
}
