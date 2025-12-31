import { Metadata } from 'next';
import Link from 'next/link';
import { getAllServiceSlugs, getServiceBySlug, getPagesByService } from '@/lib/data';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  const slugs = await getAllServiceSlugs();
  return slugs.map((slug) => ({ service: slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ service: string }> }): Promise<Metadata> {
  const { service } = await params;
  const serviceData = await getServiceBySlug(service);

  if (!serviceData) {
    return { title: 'Service Not Found' };
  }

  return {
    title: `${serviceData.name} in Johannesburg | King Tea Dreadlocks - From ${serviceData.pricing.displayPrice}`,
    description: `Professional ${serviceData.name} service across Johannesburg. ${serviceData.shortDescription} Book now from ${serviceData.pricing.displayPrice}!`,
    keywords: serviceData.seoKeywords.join(', '),
  };
}

export default async function ServicePage({ params }: { params: Promise<{ service: string }> }) {
  const { service } = await params;
  const serviceData = await getServiceBySlug(service);
  const pages = await getPagesByService(service);

  if (!serviceData) {
    notFound();
  }

  // Group locations by region
  const locationsByRegion = pages.reduce((acc, page) => {
    const location = page.location;
    const region = page.serviceArea.split(',')[0] || 'Other';
    if (!acc[region]) acc[region] = [];
    acc[region].push(page);
    return acc;
  }, {} as Record<string, typeof pages>);

  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-primary text-white pt-32 pb-20">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm mb-6">
              <span className="font-medium">{serviceData.category.toUpperCase()}</span>
            </div>
            <h1 className="font-heading text-5xl md:text-7xl font-bold mb-6">
              {serviceData.name}
            </h1>
            <p className="text-xl md:text-2xl mb-8">
              {serviceData.shortDescription}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <div className="bg-white/20 backdrop-blur-sm px-8 py-4 rounded-full">
                <span className="text-sm opacity-80">Starting from</span>
                <div className="font-heading text-4xl font-bold">{serviceData.pricing.displayPrice}</div>
              </div>
              <div className="bg-white/20 backdrop-blur-sm px-8 py-4 rounded-full">
                <span className="text-sm opacity-80">Duration</span>
                <div className="font-heading text-4xl font-bold">{serviceData.duration.displayDuration}</div>
              </div>
            </div>
            <a href="tel:0747903768" className="btn btn-large bg-white text-primary hover:bg-gray-100">
              <i className="fas fa-phone"></i> Book This Service
            </a>
          </div>
        </div>
      </section>

      {/* Service Details */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto mb-16">
            <h2 className="font-heading text-4xl font-bold mb-8 text-center">Benefits</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {serviceData.benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                  <i className="fas fa-check-circle text-2xl text-primary mt-1"></i>
                  <span className="text-lg">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Target Audience */}
          <div className="max-w-4xl mx-auto mb-16 text-center">
            <h2 className="font-heading text-4xl font-bold mb-4">Perfect For</h2>
            <p className="text-xl text-gray-600">{serviceData.targetAudience}</p>
          </div>
        </div>
      </section>

      {/* Available Locations */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              {serviceData.name} Available in {pages.length} Locations
            </h2>
            <p className="text-xl text-gray-600">
              Click a location to book your appointment
            </p>
          </div>

          <div className="max-w-6xl mx-auto space-y-12">
            {Object.entries(locationsByRegion).map(([region, locationPages]) => (
              <div key={region}>
                <h3 className="font-heading text-2xl font-bold mb-6 text-primary">
                  {region}
                </h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {locationPages.map((page) => (
                    <Link
                      key={page.id}
                      href={`/${page.id}`}
                      className="p-6 bg-white rounded-xl hover:shadow-lg transition-all hover:-translate-y-1 group"
                    >
                      <div className="flex items-center gap-3">
                        <i className="fas fa-map-marker-alt text-2xl text-primary group-hover:scale-110 transition-transform"></i>
                        <div>
                          <div className="font-semibold text-dark">{page.location}</div>
                          <div className="text-sm text-primary">{page.pricing.basePrice}</div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-primary text-white">
        <div className="container-custom text-center">
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
            Ready for Professional {serviceData.name}?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Available across all Johannesburg locations. Book today!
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
