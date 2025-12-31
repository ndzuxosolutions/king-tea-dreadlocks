import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { getAllPageSlugs, getServiceLocationPage } from '@/lib/data';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  const slugs = await getAllPageSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = await getServiceLocationPage(slug);

  if (!page) {
    return {
      title: 'Page Not Found',
    };
  }

  return {
    title: page.pageTitle,
    description: page.metaDescription,
    keywords: [...page.keywords, ...page.localKeywords].join(', '),
    openGraph: {
      title: page.pageTitle,
      description: page.metaDescription,
      images: [page.images.heroImage.url],
    },
  };
}

export default async function ServiceLocationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = await getServiceLocationPage(slug);

  if (!page) {
    notFound();
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: page.heroHeadline,
    description: page.shortDescription,
    provider: {
      '@type': 'LocalBusiness',
      name: page.businessName,
      telephone: page.ctaPhone,
      address: {
        '@type': 'PostalAddress',
        addressLocality: page.location,
        addressRegion: 'Gauteng',
        addressCountry: 'ZA',
      },
    },
    areaServed: page.serviceArea,
    offers: {
      '@type': 'Offer',
      price: page.pricing.basePrice.replace('R', ''),
      priceCurrency: 'ZAR',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center pt-20">
        <div className="absolute inset-0">
          <Image
            src={page.images.heroImage.url}
            alt={page.images.heroImage.alt}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-overlay"></div>
        </div>

        <div className="container-custom relative z-10 text-white text-center">
          <div className="max-w-4xl mx-auto">
            <div className="inline-block px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm mb-6">
              <span className="font-medium">{page.service} • {page.location}</span>
            </div>
            <h1 className="font-heading text-4xl md:text-6xl font-bold mb-6">
              {page.heroHeadline}
            </h1>
            <p className="text-xl md:text-2xl mb-8">
              {page.heroSubheadline}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={`tel:${page.ctaPhone.replace(/\s/g, '')}`}
                className="btn btn-large bg-white text-primary hover:bg-gray-100"
              >
                <i className="fas fa-phone"></i> {page.ctaText}
              </a>
              <a
                href={`https://wa.me/${page.ctaWhatsApp.replace(/\s/g, '')}`}
                className="btn btn-large border-2 border-white text-white hover:bg-white/10"
              >
                <i className="fab fa-whatsapp"></i> {page.ctaSecondary}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Info Bar */}
      <section className="bg-white border-b py-6">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-3xl font-heading font-bold text-primary mb-1">
                {page.pricing.basePrice}
              </div>
              <div className="text-sm text-gray-600">Starting Price</div>
            </div>
            <div>
              <div className="text-3xl font-heading font-bold text-primary mb-1">
                {page.duration}
              </div>
              <div className="text-sm text-gray-600">Duration</div>
            </div>
            <div>
              <div className="text-3xl font-heading font-bold text-primary mb-1">
                {page.yearsExperience}
              </div>
              <div className="text-sm text-gray-600">Experience</div>
            </div>
            <div>
              <div className="text-3xl font-heading font-bold text-primary mb-1">
                5★
              </div>
              <div className="text-sm text-gray-600">Client Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Column */}
            <div className="lg:col-span-2 space-y-12">
              {/* Description */}
              <div>
                <h2 className="font-heading text-3xl font-bold mb-6">
                  {page.h2Headings[0]}
                </h2>
                <div className="prose prose-lg max-w-none">
                  {page.description.split('\n\n').map((paragraph, index) => (
                    <p key={index} className="text-gray-700 mb-4">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              {/* Benefits */}
              <div>
                <h2 className="font-heading text-3xl font-bold mb-6">
                  {page.h2Headings[2] || 'Benefits of This Service'}
                </h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {page.benefits.map((benefit, index) => (
                    <div key={index} className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                      <i className="fas fa-check-circle text-2xl text-primary mt-1"></i>
                      <span className="text-gray-700">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Process */}
              <div>
                <h2 className="font-heading text-3xl font-bold mb-6">
                  {page.h2Headings[1] || 'Our Process'}
                </h2>
                <div className="space-y-6">
                  {page.process.map((step) => (
                    <div key={step.step} className="flex gap-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-primary text-white flex items-center justify-center font-bold">
                        {step.step}
                      </div>
                      <div>
                        <h3 className="font-semibold text-xl mb-2">{step.title}</h3>
                        <p className="text-gray-600">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Gallery */}
              <div>
                <h2 className="font-heading text-3xl font-bold mb-6">Gallery</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {page.images.gallery.map((image, index) => (
                    <div key={index} className="relative aspect-square rounded-xl overflow-hidden">
                      <Image
                        src={image.url}
                        alt={image.alt}
                        fill
                        className="object-cover hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQ */}
              <div>
                <h2 className="font-heading text-3xl font-bold mb-6">
                  {page.h2Headings[5] || 'Frequently Asked Questions'}
                </h2>
                <div className="space-y-6">
                  {page.faq.map((item, index) => (
                    <div key={index} className="border-b border-gray-200 pb-6 last:border-0">
                      <h3 className="font-semibold text-xl mb-3 text-primary">
                        {item.question}
                      </h3>
                      <p className="text-gray-700">{item.answer}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Testimonials */}
              {page.testimonials.length > 0 && (
                <div>
                  <h2 className="font-heading text-3xl font-bold mb-6">
                    Client Reviews
                  </h2>
                  <div className="space-y-6">
                    {page.testimonials.map((testimonial, index) => (
                      <div key={index} className="card">
                        <div className="flex gap-1 mb-4">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <i key={i} className="fas fa-star text-accent-light"></i>
                          ))}
                        </div>
                        <p className="text-lg italic text-gray-700 mb-4">
                          &ldquo;{testimonial.text}&rdquo;
                        </p>
                        <div className="font-semibold">{testimonial.name}</div>
                        <div className="text-sm text-gray-500">{testimonial.location}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Booking Card */}
              <div className="card sticky top-24">
                <h3 className="font-heading text-2xl font-bold mb-6">Book This Service</h3>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between items-center pb-4 border-b">
                    <span className="text-gray-600">Price</span>
                    <span className="font-heading text-2xl font-bold text-primary">
                      {page.pricing.basePrice}
                    </span>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b">
                    <span className="text-gray-600">Duration</span>
                    <span className="font-semibold">{page.duration}</span>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b">
                    <span className="text-gray-600">Location</span>
                    <span className="font-semibold">{page.location}</span>
                  </div>
                </div>

                <a
                  href={`tel:${page.ctaPhone.replace(/\s/g, '')}`}
                  className="btn btn-primary w-full justify-center mb-3"
                >
                  <i className="fas fa-phone"></i> Call Now
                </a>

                <a
                  href={`https://wa.me/${page.ctaWhatsApp.replace(/\s/g, '')}`}
                  className="btn btn-secondary w-full justify-center"
                >
                  <i className="fab fa-whatsapp"></i> WhatsApp
                </a>

                <div className="mt-6 pt-6 border-t">
                  <h4 className="font-semibold mb-3">Why Choose Us?</h4>
                  <ul className="space-y-2">
                    {page.guarantees.map((guarantee, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <i className="fas fa-shield-alt text-primary mt-1"></i>
                        <span>{guarantee}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Service Area */}
              <div className="card">
                <h3 className="font-heading text-xl font-bold mb-4">Service Area</h3>
                <p className="text-gray-600 mb-4">{page.serviceArea}</p>
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">Nearby Landmarks:</h4>
                  <ul className="space-y-1">
                    {page.nearbyLandmarks.slice(0, 5).map((landmark, index) => (
                      <li key={index} className="text-sm text-gray-600 flex items-center gap-2">
                        <i className="fas fa-map-marker-alt text-primary text-xs"></i>
                        {landmark}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Related Services */}
              {page.relatedServices.length > 0 && (
                <div className="card">
                  <h3 className="font-heading text-xl font-bold mb-4">Related Services</h3>
                  <div className="space-y-3">
                    {page.relatedServices.map((serviceSlug, index) => (
                      <Link
                        key={index}
                        href={`/services/${serviceSlug}`}
                        className="block p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                      >
                        <span className="text-primary hover:text-primary-dark font-medium">
                          {serviceSlug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                        </span>
                        <i className="fas fa-arrow-right float-right mt-1"></i>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-primary text-white">
        <div className="container-custom text-center">
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
            Ready to Book Your {page.service} in {page.location}?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Professional service, affordable pricing, and 10+ years of experience
          </p>
          <a
            href={`tel:${page.ctaPhone.replace(/\s/g, '')}`}
            className="btn btn-large bg-white text-primary hover:bg-gray-100 inline-flex"
          >
            <i className="fas fa-phone"></i> Call {page.ctaPhone}
          </a>
        </div>
      </section>
    </>
  );
}
