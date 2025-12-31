import Link from 'next/link';
import Image from 'next/image';
import { getAllServices, getAllLocations, getBusinessProfile } from '@/lib/data';

export default async function HomePage() {
  const services = await getAllServices();
  const locations = await getAllLocations();
  const businessProfile = await getBusinessProfile();

  const featuredServices = services.slice(0, 6);
  const featuredLocations = locations.filter(loc =>
    ['soweto', 'sandton', 'roodepoort', 'alexandra', 'rosebank', 'randburg'].includes(loc.id)
  ).slice(0, 6);

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-primary pt-20">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23000000\' fill-opacity=\'0.4\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
          }}></div>
        </div>

        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm mb-8 animate-fadeInDown">
              <i className="fas fa-star text-accent-light"></i>
              <span className="font-medium">10+ Years of Excellence</span>
            </div>

            <h1 className="font-heading text-5xl md:text-7xl font-bold mb-6 animate-fadeInUp">
              Master the Art of<br />
              Authentic Dreadlocks
            </h1>

            <p className="text-xl md:text-2xl mb-12 text-white/90 animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
              Professional dreadlock styling and maintenance in Johannesburg.<br />
              Where tradition meets modern excellence.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
              <a
                href="tel:0747903768"
                className="btn btn-large bg-white text-primary hover:bg-gray-100 shadow-xl"
              >
                <i className="fas fa-phone"></i> Book Your Appointment
              </a>
              <Link
                href="/services"
                className="btn btn-large border-2 border-white text-white hover:bg-white/10"
              >
                <i className="fas fa-scissors"></i> View Services
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto animate-fadeInUp" style={{ animationDelay: '0.6s' }}>
              <div>
                <div className="font-heading text-4xl md:text-5xl font-bold mb-2">10+</div>
                <div className="text-white/80">Years Experience</div>
              </div>
              <div>
                <div className="font-heading text-4xl md:text-5xl font-bold mb-2">9</div>
                <div className="text-white/80">Services</div>
              </div>
              <div>
                <div className="font-heading text-4xl md:text-5xl font-bold mb-2">52</div>
                <div className="text-white/80">Areas Served</div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <div className="mouse"></div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-white py-6 border-b">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex items-center justify-center gap-3">
              <i className="fas fa-certificate text-2xl text-primary"></i>
              <span className="font-medium text-sm md:text-base">Certified Stylist</span>
            </div>
            <div className="flex items-center justify-center gap-3">
              <i className="fas fa-leaf text-2xl text-primary"></i>
              <span className="font-medium text-sm md:text-base">Organic Products</span>
            </div>
            <div className="flex items-center justify-center gap-3">
              <i className="fas fa-clock text-2xl text-primary"></i>
              <span className="font-medium text-sm md:text-base">Flexible Hours</span>
            </div>
            <div className="flex items-center justify-center gap-3">
              <i className="fas fa-shield-alt text-2xl text-primary"></i>
              <span className="font-medium text-sm md:text-base">Quality Guaranteed</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-medium mb-4">
              Our Expertise
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              Premium Dreadlock Services
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Crafted with care, styled with passion, maintained with precision
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredServices.map((service, index) => (
              <div
                key={service.id}
                className="card card-hover group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-20 h-20 rounded-full bg-gradient-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <i className={`fas ${
                    service.slug === 'dreadlock-wash' ? 'fa-water' :
                    service.slug === 'dreadlock-twist' ? 'fa-sync-alt' :
                    service.slug === 'crotchet-dreadlocks' ? 'fa-braid' :
                    service.slug === 'dreadlock-dye' ? 'fa-palette' :
                    service.slug === 'micro-locks' ? 'fa-grip-lines' :
                    'fa-magic'
                  } text-3xl text-white`}></i>
                </div>

                <h3 className="font-heading text-2xl font-semibold mb-3">{service.name}</h3>
                <p className="text-gray-600 mb-4">{service.shortDescription}</p>

                <div className="font-heading text-3xl font-bold text-primary mb-6">
                  {service.pricing.displayPrice}
                </div>

                <ul className="space-y-2 mb-6">
                  {service.benefits.slice(0, 3).map((benefit, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <i className="fas fa-check text-primary mt-1"></i>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={`/services/${service.slug}`}
                  className="btn btn-secondary w-full justify-center"
                >
                  Learn More
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/services" className="btn btn-primary btn-large">
              View All Services <i className="fas fa-arrow-right"></i>
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-medium mb-4">
                About King Tea
              </span>
              <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
                {businessProfile.tagline}
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                {businessProfile.about.story}
              </p>
              <p className="text-lg text-gray-600 mb-8">
                {businessProfile.about.philosophy}
              </p>

              <div className="space-y-4 mb-8">
                {businessProfile.about.uniqueSellingPoints.map((point, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <i className="fas fa-check-circle text-2xl text-primary mt-1"></i>
                    <span className="text-lg">{point}</span>
                  </div>
                ))}
              </div>

              <Link href="/about" className="btn btn-primary">
                Learn More About Us <i className="fas fa-arrow-right"></i>
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="aspect-square rounded-2xl bg-gradient-primary"></div>
                <div className="aspect-square rounded-2xl bg-secondary/20"></div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="aspect-square rounded-2xl bg-secondary/30"></div>
                <div className="aspect-square rounded-2xl bg-primary/20"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Locations Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-medium mb-4">
              Service Areas
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              Serving All of Johannesburg
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Professional dreadlock services available across 52+ locations in greater Johannesburg
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {featuredLocations.map((location) => (
              <Link
                key={location.id}
                href={`/locations/${location.id}`}
                className="p-6 bg-white rounded-xl hover:shadow-lg transition-all hover:-translate-y-1 text-center group"
              >
                <i className="fas fa-map-marker-alt text-3xl text-primary mb-3 group-hover:scale-110 transition-transform block"></i>
                <h3 className="font-semibold text-dark mb-1">{location.name}</h3>
                <p className="text-sm text-gray-500">{location.region}</p>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/locations" className="btn btn-primary btn-large">
              View All Locations <i className="fas fa-arrow-right"></i>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-medium mb-4">
              Client Reviews
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              What Our Clients Say
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {businessProfile.testimonials.map((testimonial, index) => (
              <div key={index} className="card">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <i key={i} className="fas fa-star text-accent-light"></i>
                  ))}
                </div>
                <p className="text-lg italic text-gray-700 mb-6">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center text-white font-bold">
                    {testimonial.author.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold">{testimonial.author}</div>
                    <div className="text-sm text-gray-500">{testimonial.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-primary text-white">
        <div className="container-custom text-center">
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
            Ready to Transform Your Locs?
          </h2>
          <p className="text-xl mb-12 max-w-2xl mx-auto">
            Book your appointment today and experience the King Tea difference
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="tel:0747903768"
              className="btn btn-large bg-white text-primary hover:bg-gray-100"
            >
              <i className="fas fa-phone"></i> Call 074 790 3768
            </a>
            <Link
              href="/contact"
              className="btn btn-large border-2 border-white text-white hover:bg-white/10"
            >
              <i className="fas fa-envelope"></i> Send Message
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
