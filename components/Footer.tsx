import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-dark text-white">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <i className="fas fa-crown text-3xl text-primary"></i>
              <div className="flex flex-col">
                <span className="font-heading text-xl font-bold">King Tea</span>
                <span className="font-heading text-sm text-primary">Dreadlocks</span>
              </div>
            </div>
            <p className="text-gray-400 mb-4">
              Professional dreadlock styling and maintenance in Johannesburg. 10+ years of excellence.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-dark-light hover:bg-primary transition-colors flex items-center justify-center"
              >
                <i className="fab fa-facebook-f"></i>
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-dark-light hover:bg-primary transition-colors flex items-center justify-center"
              >
                <i className="fab fa-instagram"></i>
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-dark-light hover:bg-primary transition-colors flex items-center justify-center"
              >
                <i className="fab fa-twitter"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-lg font-semibold mb-6 text-primary">
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-gray-400 hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-400 hover:text-primary transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/locations" className="text-gray-400 hover:text-primary transition-colors">
                  Service Areas
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-400 hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading text-lg font-semibold mb-6 text-primary">
              Our Services
            </h3>
            <ul className="space-y-3">
              <li>
                <Link href="/services/dreadlock-wash" className="text-gray-400 hover:text-primary transition-colors">
                  Dreadlock Wash
                </Link>
              </li>
              <li>
                <Link href="/services/dreadlock-twist" className="text-gray-400 hover:text-primary transition-colors">
                  Twist & Maintenance
                </Link>
              </li>
              <li>
                <Link href="/services/crotchet-dreadlocks" className="text-gray-400 hover:text-primary transition-colors">
                  Crotchet Locs
                </Link>
              </li>
              <li>
                <Link href="/services/micro-locks" className="text-gray-400 hover:text-primary transition-colors">
                  Micro Locks
                </Link>
              </li>
              <li>
                <Link href="/services/invisible-locks" className="text-gray-400 hover:text-primary transition-colors">
                  Invisible Locks
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading text-lg font-semibold mb-6 text-primary">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <i className="fas fa-phone text-primary mt-1"></i>
                <div>
                  <p className="text-gray-400 text-sm">Phone</p>
                  <a href="tel:0747903768" className="text-white hover:text-primary transition-colors">
                    074 790 3768
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <i className="fas fa-envelope text-primary mt-1"></i>
                <div>
                  <p className="text-gray-400 text-sm">Email</p>
                  <a href="mailto:info@kingteadreadlocks.com" className="text-white hover:text-primary transition-colors">
                    info@kingteadreadlocks.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <i className="fas fa-map-marker-alt text-primary mt-1"></i>
                <div>
                  <p className="text-gray-400 text-sm">Roodepoort Studio</p>
                  <p className="text-white">2 Chisnau Crescent, Cosmo City</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-dark-light mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-sm text-center md:text-left">
            &copy; {new Date().getFullYear()} King Tea Dreadlocks. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <Link href="/privacy" className="text-gray-400 hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-gray-400 hover:text-primary transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
