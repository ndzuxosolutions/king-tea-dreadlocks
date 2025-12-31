import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact King Tea Dreadlocks | Book Your Appointment Today',
  description: 'Book your dreadlock appointment in Johannesburg. Call 074 790 3768, WhatsApp, or visit us at Roodepoort or Kensington. Professional loc care from R50.',
  keywords: 'contact King Tea Dreadlocks, book dreadlock appointment, Johannesburg loc specialist, dreadlock booking',
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-primary text-white pt-32 pb-20">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-heading text-5xl md:text-6xl font-bold mb-6">
              Get In Touch
            </h1>
            <p className="text-xl md:text-2xl">
              Ready to transform your locs? We're here to help!
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Information */}
            <div>
              <h2 className="font-heading text-4xl font-bold mb-8">Contact Information</h2>

              <div className="space-y-8 mb-12">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-primary flex items-center justify-center flex-shrink-0">
                    <i className="fas fa-phone text-white text-xl"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold text-xl mb-2">Phone</h3>
                    <a
                      href="tel:0747903768"
                      className="text-lg text-primary hover:text-primary-dark"
                    >
                      074 790 3768
                    </a>
                    <p className="text-gray-600 mt-1">Mon-Sat: 9 AM - 6 PM</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-primary flex items-center justify-center flex-shrink-0">
                    <i className="fab fa-whatsapp text-white text-xl"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold text-xl mb-2">WhatsApp</h3>
                    <a
                      href="https://wa.me/27747903768"
                      className="text-lg text-primary hover:text-primary-dark"
                    >
                      074 790 3768
                    </a>
                    <p className="text-gray-600 mt-1">Quick responses</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-primary flex items-center justify-center flex-shrink-0">
                    <i className="fas fa-envelope text-white text-xl"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold text-xl mb-2">Email</h3>
                    <a
                      href="mailto:info@kingteadreadlocks.com"
                      className="text-lg text-primary hover:text-primary-dark"
                    >
                      info@kingteadreadlocks.com
                    </a>
                    <p className="text-gray-600 mt-1">We'll respond within 24 hours</p>
                  </div>
                </div>
              </div>

              <div className="card bg-gray-50">
                <h3 className="font-heading text-2xl font-bold mb-6">Our Studios</h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-lg mb-2">Roodepoort Studio</h4>
                    <p className="text-gray-600">2 Chisnau Crescent, Cosmo City</p>
                    <p className="text-gray-600">Roodepoort, Johannesburg</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-2">Kensington Studio</h4>
                    <p className="text-gray-600">Kensington</p>
                    <p className="text-gray-600">Johannesburg</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="card">
              <h2 className="font-heading text-3xl font-bold mb-6">Send Us a Message</h2>
              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block font-medium mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none transition-colors"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block font-medium mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none transition-colors"
                    placeholder="074 123 4567"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block font-medium mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none transition-colors"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="block font-medium mb-2">
                    Service Interested In
                  </label>
                  <select
                    id="service"
                    name="service"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none transition-colors"
                  >
                    <option value="">Select a service</option>
                    <option value="wash">Dreadlock Wash - R50</option>
                    <option value="twist">Twist - R150</option>
                    <option value="twist-style">Twist & Style - R200</option>
                    <option value="crotchet">Crotchet - R250</option>
                    <option value="crotchet-style">Crotchet & Style - R300</option>
                    <option value="repair">Dread Repair - R300</option>
                    <option value="dye">Dye - R150</option>
                    <option value="invisible">Invisible Locks - R500</option>
                    <option value="micro">Micro Locks - R2500</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="location" className="block font-medium mb-2">
                    Your Location
                  </label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none transition-colors"
                    placeholder="e.g., Soweto, Sandton"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block font-medium mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none transition-colors"
                    placeholder="Tell us about your locs or any questions you have..."
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary w-full justify-center text-lg">
                  <i className="fas fa-paper-plane"></i> Send Message
                </button>

                <p className="text-sm text-gray-600 text-center">
                  Or call us directly at{' '}
                  <a href="tel:0747903768" className="text-primary hover:text-primary-dark font-semibold">
                    074 790 3768
                  </a>
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-heading text-4xl font-bold mb-4">Frequently Asked Questions</h2>
            </div>

            <div className="space-y-6">
              <div className="card">
                <h3 className="font-semibold text-xl mb-3 text-primary">
                  Do I need to book an appointment?
                </h3>
                <p className="text-gray-700">
                  We recommend booking in advance for most services. Walk-ins are accepted for quick services like
                  dreadlock wash, subject to availability. Call 074 790 3768 to book.
                </p>
              </div>

              <div className="card">
                <h3 className="font-semibold text-xl mb-3 text-primary">
                  What are your operating hours?
                </h3>
                <p className="text-gray-700">
                  Monday to Saturday: 9:00 AM - 6:00 PM. Sunday: Closed (By appointment only for micro locs).
                  Public holidays: Closed.
                </p>
              </div>

              <div className="card">
                <h3 className="font-semibold text-xl mb-3 text-primary">
                  What payment methods do you accept?
                </h3>
                <p className="text-gray-700">
                  We accept Cash, Card, EFT, SnapScan, and Zapper. Payment is due at the end of your service.
                </p>
              </div>

              <div className="card">
                <h3 className="font-semibold text-xl mb-3 text-primary">
                  Do you offer mobile services?
                </h3>
                <p className="text-gray-700">
                  Currently, all services are provided at our studios in Roodepoort and Kensington. Both locations
                  are easily accessible from all Johannesburg areas.
                </p>
              </div>

              <div className="card">
                <h3 className="font-semibold text-xl mb-3 text-primary">
                  What is your cancellation policy?
                </h3>
                <p className="text-gray-700">
                  Standard services: 24 hours notice required or 50% cancellation fee applies. Premium services
                  (micro locs, invisible locs): 48 hours notice required or deposit forfeited. Free rescheduling
                  with adequate notice.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
