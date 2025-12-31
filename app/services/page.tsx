import { Metadata } from 'next';
import Link from 'next/link';
import { getAllServices } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Dreadlock Services Johannesburg | King Tea Dreadlocks',
  description: 'Complete range of professional dreadlock services in Johannesburg. Wash, Twist, Crotchet, Dye, Micro Locks, Invisible Locks & more. From R50. Book now!',
  keywords: 'dreadlock services, loc services Johannesburg, dreadlock maintenance, crotchet locs, micro locks, dreadlock wash, loc repair',
};

export default async function ServicesPage() {
  const services = await getAllServices();

  const categories = {
    maintenance: services.filter(s => s.category === 'maintenance'),
    styling: services.filter(s => s.category === 'styling'),
    installation: services.filter(s => s.category === 'installation'),
    repair: services.filter(s => s.category === 'repair'),
    coloring: services.filter(s => s.category === 'coloring'),
  };

  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-primary text-white pt-32 pb-20">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-heading text-5xl md:text-6xl font-bold mb-6">
              Professional Dreadlock Services
            </h1>
            <p className="text-xl md:text-2xl mb-8">
              Expert care for every stage of your loc journey. From starter locs to mature maintenance.
            </p>
            <a href="tel:0747903768" className="btn btn-large bg-white text-primary hover:bg-gray-100">
              <i className="fas fa-phone"></i> Book Appointment
            </a>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding">
        <div className="container-custom">
          {/* Maintenance Services */}
          <div className="mb-20">
            <h2 className="font-heading text-4xl font-bold mb-4">Maintenance Services</h2>
            <p className="text-xl text-gray-600 mb-12">
              Regular upkeep to keep your locs healthy, clean, and looking their best
            </p>
            <div className="grid md:grid-cols-2 gap-8">
              {categories.maintenance.map((service) => (
                <div key={service.id} className="card card-hover group">
                  <div className="flex items-start gap-6">
                    <div className="flex-shrink-0 w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                      <i className={`fas ${
                        service.slug === 'dreadlock-wash' ? 'fa-water' : 'fa-sync-alt'
                      } text-2xl text-white`}></i>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-heading text-2xl font-semibold mb-2">{service.name}</h3>
                      <p className="text-gray-600 mb-4">{service.shortDescription}</p>
                      <div className="flex items-center justify-between mb-4">
                        <span className="font-heading text-3xl font-bold text-primary">
                          {service.pricing.displayPrice}
                        </span>
                        <span className="text-gray-500">
                          <i className="fas fa-clock mr-2"></i>
                          {service.duration.displayDuration}
                        </span>
                      </div>
                      <Link
                        href={`/services/${service.slug}`}
                        className="btn btn-secondary w-full justify-center"
                      >
                        View Details <i className="fas fa-arrow-right"></i>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Styling Services */}
          <div className="mb-20">
            <h2 className="font-heading text-4xl font-bold mb-4">Styling Services</h2>
            <p className="text-xl text-gray-600 mb-12">
              Transform your locs for special occasions or everyday elegance
            </p>
            <div className="grid md:grid-cols-2 gap-8">
              {categories.styling.map((service) => (
                <div key={service.id} className="card card-hover group">
                  <div className="flex items-start gap-6">
                    <div className="flex-shrink-0 w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                      <i className="fas fa-magic text-2xl text-white"></i>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-heading text-2xl font-semibold mb-2">{service.name}</h3>
                      <p className="text-gray-600 mb-4">{service.shortDescription}</p>
                      <div className="flex items-center justify-between mb-4">
                        <span className="font-heading text-3xl font-bold text-primary">
                          {service.pricing.displayPrice}
                        </span>
                        <span className="text-gray-500">
                          <i className="fas fa-clock mr-2"></i>
                          {service.duration.displayDuration}
                        </span>
                      </div>
                      <Link
                        href={`/services/${service.slug}`}
                        className="btn btn-secondary w-full justify-center"
                      >
                        View Details <i className="fas fa-arrow-right"></i>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Installation Services */}
          <div className="mb-20">
            <h2 className="font-heading text-4xl font-bold mb-4">Installation Services</h2>
            <p className="text-xl text-gray-600 mb-12">
              Professional loc creation and extension services
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {categories.installation.map((service) => (
                <div key={service.id} className="card card-hover group">
                  <div className="w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform mx-auto">
                    <i className={`fas ${
                      service.slug === 'crotchet-dreadlocks' ? 'fa-braid' :
                      service.slug === 'invisible-locks' ? 'fa-eye-slash' :
                      'fa-grip-lines'
                    } text-2xl text-white`}></i>
                  </div>
                  <h3 className="font-heading text-2xl font-semibold mb-2 text-center">{service.name}</h3>
                  <p className="text-gray-600 mb-4 text-center">{service.shortDescription}</p>
                  <div className="text-center mb-4">
                    <span className="font-heading text-3xl font-bold text-primary">
                      {service.pricing.displayPrice}
                    </span>
                    <div className="text-gray-500 mt-2">
                      <i className="fas fa-clock mr-2"></i>
                      {service.duration.displayDuration}
                    </div>
                  </div>
                  <Link
                    href={`/services/${service.slug}`}
                    className="btn btn-secondary w-full justify-center"
                  >
                    View Details <i className="fas fa-arrow-right"></i>
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Repair Services */}
          {categories.repair.length > 0 && (
            <div className="mb-20">
              <h2 className="font-heading text-4xl font-bold mb-4">Repair Services</h2>
              <p className="text-xl text-gray-600 mb-12">
                Expert solutions for damaged, thin, or problem locs
              </p>
              <div className="grid md:grid-cols-2 gap-8">
                {categories.repair.map((service) => (
                  <div key={service.id} className="card card-hover group">
                    <div className="flex items-start gap-6">
                      <div className="flex-shrink-0 w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                        <i className="fas fa-tools text-2xl text-white"></i>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-heading text-2xl font-semibold mb-2">{service.name}</h3>
                        <p className="text-gray-600 mb-4">{service.shortDescription}</p>
                        <div className="flex items-center justify-between mb-4">
                          <span className="font-heading text-3xl font-bold text-primary">
                            {service.pricing.displayPrice}
                          </span>
                          <span className="text-gray-500">
                            <i className="fas fa-clock mr-2"></i>
                            {service.duration.displayDuration}
                          </span>
                        </div>
                        <Link
                          href={`/services/${service.slug}`}
                          className="btn btn-secondary w-full justify-center"
                        >
                          View Details <i className="fas fa-arrow-right"></i>
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Color Services */}
          {categories.coloring.length > 0 && (
            <div>
              <h2 className="font-heading text-4xl font-bold mb-4">Color Services</h2>
              <p className="text-xl text-gray-600 mb-12">
                Safe, professional coloring for dreadlocks
              </p>
              <div className="grid md:grid-cols-2 gap-8">
                {categories.coloring.map((service) => (
                  <div key={service.id} className="card card-hover group">
                    <div className="flex items-start gap-6">
                      <div className="flex-shrink-0 w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                        <i className="fas fa-palette text-2xl text-white"></i>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-heading text-2xl font-semibold mb-2">{service.name}</h3>
                        <p className="text-gray-600 mb-4">{service.shortDescription}</p>
                        <div className="flex items-center justify-between mb-4">
                          <span className="font-heading text-3xl font-bold text-primary">
                            {service.pricing.displayPrice}
                          </span>
                          <span className="text-gray-500">
                            <i className="fas fa-clock mr-2"></i>
                            {service.duration.displayDuration}
                          </span>
                        </div>
                        <Link
                          href={`/services/${service.slug}`}
                          className="btn btn-secondary w-full justify-center"
                        >
                          View Details <i className="fas fa-arrow-right"></i>
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-primary text-white">
        <div className="container-custom text-center">
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
            Not Sure Which Service You Need?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Call us for a free consultation and we'll recommend the perfect service for your locs
          </p>
          <a
            href="tel:0747903768"
            className="btn btn-large bg-white text-primary hover:bg-gray-100 inline-flex"
          >
            <i className="fas fa-phone"></i> Call 074 790 3768
          </a>
        </div>
      </section>
    </>
  );
}
