'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-lg' : 'bg-white/95'
      }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <i className="fas fa-crown text-3xl text-primary group-hover:text-primary-dark transition-colors"></i>
            <div className="flex flex-col">
              <span className="font-heading text-xl md:text-2xl font-bold text-dark">
                King Tea
              </span>
              <span className="font-heading text-xs md:text-sm text-secondary">
                Dreadlocks
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link
              href="/"
              className="font-medium text-gray-700 hover:text-primary transition-colors"
            >
              Home
            </Link>
            <Link
              href="/services"
              className="font-medium text-gray-700 hover:text-primary transition-colors"
            >
              Services
            </Link>
            <Link
              href="/locations"
              className="font-medium text-gray-700 hover:text-primary transition-colors"
            >
              Locations
            </Link>
            <Link
              href="/about"
              className="font-medium text-gray-700 hover:text-primary transition-colors"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="font-medium text-gray-700 hover:text-primary transition-colors"
            >
              Contact
            </Link>
            <a
              href="tel:0747903768"
              className="btn btn-primary"
            >
              <i className="fas fa-phone"></i> 074 790 3768
            </a>
          </nav>

          {/* Mobile Actions */}
          <div className="flex lg:hidden items-center gap-4">
            <a
              href="tel:0747903768"
              className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center text-white shadow-md hover:shadow-lg transition-all"
            >
              <i className="fas fa-phone"></i>
            </a>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="w-12 h-12 flex flex-col items-center justify-center gap-1.5"
              aria-label="Toggle menu"
            >
              <span
                className={`w-6 h-0.5 bg-dark transition-all ${
                  isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''
                }`}
              ></span>
              <span
                className={`w-6 h-0.5 bg-dark transition-all ${
                  isMobileMenuOpen ? 'opacity-0' : ''
                }`}
              ></span>
              <span
                className={`w-6 h-0.5 bg-dark transition-all ${
                  isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
                }`}
              ></span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed inset-0 top-20 bg-white transition-transform duration-300 ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <nav className="flex flex-col p-8 gap-6">
          <Link
            href="/"
            className="text-lg font-medium text-gray-700 hover:text-primary transition-colors"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            href="/services"
            className="text-lg font-medium text-gray-700 hover:text-primary transition-colors"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Services
          </Link>
          <Link
            href="/locations"
            className="text-lg font-medium text-gray-700 hover:text-primary transition-colors"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Locations
          </Link>
          <Link
            href="/about"
            className="text-lg font-medium text-gray-700 hover:text-primary transition-colors"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            About
          </Link>
          <Link
            href="/contact"
            className="text-lg font-medium text-gray-700 hover:text-primary transition-colors"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Contact
          </Link>
          <a
            href="tel:0747903768"
            className="btn btn-primary w-full justify-center mt-4"
          >
            <i className="fas fa-phone"></i> Call 074 790 3768
          </a>
        </nav>
      </div>
    </header>
  );
}
