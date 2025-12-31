import { Metadata } from 'next';
import Link from 'next/link';
import { getAllLocations } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Dreadlock Services in All Johannesburg Areas | King Tea Dreadlocks',
  description: 'Professional dreadlock services across 52+ locations in Johannesburg. From Soweto to Sandton, Roodepoort to Rosebank. Find your nearest service area.',
  keywords: 'dreadlock services Johannesburg, loc specialist Soweto, dreadlocks Sandton, loc care Roodepoort, dreadlock stylist Johannesburg',
};

export default async function LocationsPage() {
  const locations = await getAllLocations();

  // Group locations by region
  const locationsByRegion = locations.reduce((acc, location) => {
    const region = location.region;
    if (!acc[region]) acc[region] = [];
    acc[region].push(location);
    return acc;
  }, {} as Record<string, typeof locations>);

  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-primary text-white pt-32 pb-20">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-heading text-5xl md:text-6xl font-bold mb-6">
              Serving All of Johannesburg
            </h1>
            <p className="text-xl md:text-2xl mb-8">
              Professional dreadlock services across 52+ locations. Find your area and book today!
            </p>
            <div className="inline-flex items-center gap-8 bg-white/20 backdrop-blur-sm px-8 py-6 rounded-2xl">
              <div className="text-center">
                <div className="font-heading text-5xl font-bold mb-2">52+</div>
                <div className="text-sm opacity-90">Locations</div>
              </div>
              <div className="w-px h-12 bg-white/30"></div>
              <div className="text-center">
                <div className="font-heading text-5xl font-bold mb-2">40km</div>
                <div className="text-sm opacity-90">Service Radius</div>
              </div>
              <div className="w-px h-12 bg-white/30"></div>
              <div className="text-center">
                <div className="font-heading text-5xl font-bold mb-2">9</div>
                <div className="text-sm opacity-90">Services</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Locations */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl font-bold mb-4">Our Studio Locations</h2>
            <p className="text-xl text-gray-600">Visit us at our professional studios</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-20">
            <div className="card card-hover">
              <div className="w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center mb-6">
                <i className="fas fa-map-marker-alt text-3xl text-white"></i>
              </div>
              <h3 className="font-heading text-2xl font-bold mb-2">Roodepoort Studio</h3>
              <p className="text-gray-600 mb-4">2 Chisnau Crescent, Cosmo City, Roodepoort</p>
              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-2 text-gray-700">
                  <i className="fas fa-phone text-primary"></i>
                  <a href="tel:0747903768" className="hover:text-primary">074 790 3768</a>
                </div>
                <div className="flex items-center gap-2 text-gray-700">
                  <i className="fas fa-clock text-primary"></i>
                  <span>Mon-Sat: 9 AM - 6 PM</span>
                </div>
              </div>
              <Link href="/locations/roodepoort" className="btn btn-secondary w-full justify-center">
                View Services <i className="fas fa-arrow-right"></i>
              </Link>
            </div>

            <div className="card card-hover">
              <div className="w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center mb-6">
                <i className="fas fa-map-marker-alt text-3xl text-white"></i>
              </div>
              <h3 className="font-heading text-2xl font-bold mb-2">Kensington Studio</h3>
              <p className="text-gray-600 mb-4">Kensington, Johannesburg</p>
              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-2 text-gray-700">
                  <i className="fas fa-phone text-primary"></i>
                  <a href="tel:0747903768" className="hover:text-primary">074 790 3768</a>
                </div>
                <div className="flex items-center gap-2 text-gray-700">
                  <i className="fas fa-clock text-primary"></i>
                  <span>Mon-Sat: 9 AM - 6 PM</span>
                </div>
              </div>
              <Link href="/locations/kensington" className="btn btn-secondary w-full justify-center">
                View Services <i className="fas fa-arrow-right"></i>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* All Service Areas */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl font-bold mb-4">All Service Areas</h2>
            <p className="text-xl text-gray-600">
              We serve clients across all Johannesburg areas. Click your location to see available services.
            </p>
          </div>

          <div className="max-w-6xl mx-auto space-y-12">
            {Object.entries(locationsByRegion).sort((a, b) => a[0].localeCompare(b[0])).map(([region, locs]) => (
              <div key={region}>
                <h3 className="font-heading text-2xl font-bold mb-6 text-primary flex items-center gap-3">
                  <i className="fas fa-location-dot"></i>
                  {region}
                </h3>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {locs.map((location) => (
                    <Link
                      key={location.id}
                      href={`/locations/${location.id}`}
                      className="p-6 bg-white rounded-xl hover:shadow-lg transition-all hover:-translate-y-1 group"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="font-semibold text-dark mb-1">{location.name}</div>
                          <div className="text-sm text-gray-500">{location.type}</div>
                          {location.distanceFromCenter.value > 0 && (
                            <div className="text-xs text-primary mt-2">
                              {location.distanceFromCenter.value}km from CBD
                            </div>
                          )}
                        </div>
                        <i className="fas fa-chevron-right text-primary group-hover:translate-x-1 transition-transform"></i>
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
            Don't See Your Area?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            We may still serve your location. Give us a call to check!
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
