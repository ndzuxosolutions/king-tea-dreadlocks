import { Metadata } from 'next';
import Link from 'next/link';
import { getBusinessProfile } from '@/lib/data';

export const metadata: Metadata = {
  title: 'About King Tea Dreadlocks | 10+ Years of Excellence in Johannesburg',
  description: '10+ years of professional dreadlock expertise in Johannesburg. Certified stylists, organic products, personalized service. Meet the team behind King Tea Dreadlocks.',
  keywords: 'about King Tea Dreadlocks, professional loctician Johannesburg, certified dreadlock stylist, organic loc products',
};

export default async function AboutPage() {
  const profile = await getBusinessProfile();

  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-primary text-white pt-32 pb-20">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-heading text-5xl md:text-6xl font-bold mb-6">
              Our Story
            </h1>
            <p className="text-xl md:text-2xl">
              {profile.tagline}
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-medium mb-4">
                Our Journey
              </span>
              <h2 className="font-heading text-4xl font-bold mb-6">
                {profile.yearsExperience}+ Years of Excellence
              </h2>
            </div>

            <div className="prose prose-lg max-w-none space-y-6 text-gray-700">
              <p className="text-xl leading-relaxed">{profile.about.story}</p>
              <p className="text-xl leading-relaxed">{profile.about.philosophy}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl font-bold mb-4">What Sets Us Apart</h2>
          </div>

          <div className="max-w-5xl mx-auto space-y-6">
            {profile.about.uniqueSellingPoints.map((point, index) => (
              <div key={index} className="card flex items-start gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-primary text-white flex items-center justify-center font-bold text-xl">
                  {index + 1}
                </div>
                <div>
                  <p className="text-lg text-gray-700">{point}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl font-bold mb-4">Professional Certifications</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {profile.certifications && profile.certifications.map((cert: any, index: number) => (
              <div key={index} className="card text-center">
                <i className="fas fa-certificate text-5xl text-primary mb-4"></i>
                <h3 className="font-heading text-xl font-bold mb-2">{cert.name}</h3>
                <p className="text-gray-600">{cert.issuer}</p>
                <p className="text-sm text-gray-500 mt-2">{cert.year}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl font-bold mb-4">Visit Our Studios</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {profile.locations.map((location, index) => (
              <div key={index} className="card">
                <div className="w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center mb-6">
                  <i className="fas fa-map-marker-alt text-3xl text-white"></i>
                </div>
                <h3 className="font-heading text-2xl font-bold mb-2">{location.name}</h3>
                <p className="text-gray-600 mb-4">{location.address}</p>
                <Link
                  href={`/locations/${location.area.toLowerCase()}`}
                  className="btn btn-secondary w-full justify-center"
                >
                  View Services <i className="fas fa-arrow-right"></i>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl font-bold mb-4">What Our Clients Say</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {profile.testimonials.map((testimonial, index) => (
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

      {/* CTA */}
      <section className="section-padding bg-gradient-primary text-white">
        <div className="container-custom text-center">
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
            Experience the King Tea Difference
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Book your appointment today and join our family of satisfied clients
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
              <i className="fas fa-envelope"></i> Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
