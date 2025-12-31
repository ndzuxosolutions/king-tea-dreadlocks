import { Metadata } from 'next';
import Link from 'next/link';
import { getAllLocationSlugs, getLocationBySlug, getPagesByLocation } from '@/lib/data';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  const slugs = await getAllLocationSlugs();
  return slugs.map((slug) => ({ location: slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ location: string }> }): Promise<Metadata> {
  const { location } = await params;
  const locationData = await getLocationBySlug(location);

  if (!locationData) {
    return { title: 'Location Not Found' };
  }

  return {
    title: `Dreadlock Services in ${locationData.name} | King Tea Dreadlocks`,
    description: `Professional dreadlock services in ${locationData.name}, ${locationData.region}. Wash, Twist, Crotchet, Micro Locks & more. Expert care from R50. Call 074 790 3768!`,
    keywords: `dreadlock services ${locationData.name}, loc specialist ${locationData.name}, dreadlocks ${locationData.region}, King Tea ${locationData.name}`,
  };
}

export default async function LocationPage({ params }: { params: Promise<{ location: string }> }) {
  const { location } = await params;
  const locationData = await getLocationBySlug(location);
  const pages = await getPagesByLocation(location);

  if (!locationData) {
    notFound();
  }

  // Group by service
  const pagesByService = pages.reduce((acc, page) => {
    const service = page.service;
    if (!acc[service]) acc[service] = [];
    acc[service].push(page);
    return acc;
  }, {} as Record<string, typeof pages>);

  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-primary text-white pt-32 pb-20">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm mb-6">
              <span className="font-medium">{locationData.region}</span>
            </div>
            <h1 className="font-heading text-5xl md:text-7xl font-bold mb-6">
              Dreadlock Services in {locationData.name}
            </h1>
            <p className="text-xl md:text-2xl mb-8">
              Professional dreadlock care for {locationData.name} residents. {pages.length} services available.
            </p>
            <a href="tel:0747903768" className="btn btn-large bg-white text-primary hover:bg-gray-100">
              <i className="fas fa-phone"></i> Book Appointment
            </a>
          </div>
        </div>
      </section>

      {/* Location Info */}
      <section className="section-padding bg-white border-b">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <i className="fas fa-map-marker-alt text-4xl text-primary mb-3"></i>
                <div className="font-heading text-xl font-bold mb-2">Location</div>
                <div className="text-gray-600">{locationData.name}, {locationData.region}</div>
              </div>
              <div>
                <i className="fas fa-road text-4xl text-primary mb-3"></i>
                <div className="font-heading text-xl font-bold mb-2">Distance from CBD</div>
                <div className="text-gray-600">
                  {locationData.distanceFromCenter.value === 0
                    ? 'City Center'
                    : `${locationData.distanceFromCenter.value}km`}
                </div>
              </div>
              <div>
                <i className="fas fa-users text-4xl text-primary mb-3"></i>
                <div className="font-heading text-xl font-bold mb-2">Area Type</div>
                <div className="text-gray-600 capitalize">{locationData.type.replace('_', ' ')}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Available */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              Services Available in {locationData.name}
            </h2>
            <p className="text-xl text-gray-600">
              All our professional services are available for {locationData.name} residents
            </p>
          </div>

          <div className="max-w-5xl mx-auto space-y-6">
            {Object.entries(pagesByService).map(([service, servicePages]) => (
              <Link
                key={service}
                href={`/${servicePages[0].id}`}
                className="card card-hover group flex items-center justify-between"
              >
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                    <i className={`fas ${
                      service.includes('Wash') ? 'fa-water' :
                      service.includes('Twist') ? 'fa-sync-alt' :
                      service.includes('Crotchet') ? 'fa-braid' :
                      service.includes('Dye') ? 'fa-palette' :
                      service.includes('Micro') ? 'fa-grip-lines' :
                      service.includes('Invisible') ? 'fa-eye-slash' :
                      service.includes('Repair') ? 'fa-tools' :
                      'fa-magic'
                    } text-2xl text-white`}></i>
                  </div>
                  <div>
                    <h3 className="font-heading text-2xl font-semibold mb-1">{service}</h3>
                    <p className="text-gray-600">{servicePages[0].shortDescription.slice(0, 100)}...</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <div className="font-heading text-3xl font-bold text-primary">
                      {servicePages[0].pricing.basePrice}
                    </div>
                    <div className="text-sm text-gray-500">{servicePages[0].duration}</div>
                  </div>
                  <i className="fas fa-chevron-right text-2xl text-primary group-hover:translate-x-2 transition-transform"></i>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* About Location */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-heading text-4xl font-bold mb-6 text-center">
              Why Choose King Tea in {locationData.name}?
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="flex items-start gap-4">
                <i className="fas fa-check-circle text-2xl text-primary mt-1"></i>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Local Expertise</h3>
                  <p className="text-gray-600">
                    We understand the {locationData.name} community and provide personalized service
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <i className="fas fa-check-circle text-2xl text-primary mt-1"></i>
                <div>
                  <h3 className="font-semibold text-lg mb-2">10+ Years Experience</h3>
                  <p className="text-gray-600">
                    Trusted dreadlock specialist serving Johannesburg for over a decade
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <i className="fas fa-check-circle text-2xl text-primary mt-1"></i>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Affordable Pricing</h3>
                  <p className="text-gray-600">
                    Quality services from R50 - accessible to all {locationData.name} residents
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <i className="fas fa-check-circle text-2xl text-primary mt-1"></i>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Professional Results</h3>
                  <p className="text-gray-600">
                    Certified stylists using organic products for healthy, beautiful locs
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-primary text-white">
        <div className="container-custom text-center">
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
            Ready to Book in {locationData.name}?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Call us now to schedule your appointment. Convenient service for all {locationData.name} residents.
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
