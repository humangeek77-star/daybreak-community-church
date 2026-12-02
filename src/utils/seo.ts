import { useEffect } from 'react';
import { siteConfig } from '../data/siteConfig';

export interface PageMetaOptions {
  title: string;
  description: string;
  canonicalPath: string;
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>;
}

export function buildChurchJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Church',
    name: siteConfig.name,
    url: 'https://www.lapeldaybreak.com',
    logo: 'https://www.lapeldaybreak.com/images/daybreak/logo-clean.svg',
    image: 'https://www.lapeldaybreak.com/images/daybreak/og-banner.jpg',
    description:
      'Daybreak Community Church in Lapel, Indiana serving Lapel, Anderson, Pendleton, and Noblesville since 1998. Sunday small groups at 9:00 AM, Sunday worship at 10:45 AM, and Wednesday classes, Kids Club, and student hot meals at 6:00 PM.',
    foundingDate: siteConfig.established,
    telephone: '+1-765-534-4555',
    email: siteConfig.contact.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteConfig.location.street,
      addressLocality: 'Lapel',
      addressRegion: 'IN',
      postalCode: '46051',
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 40.0731,
      longitude: -85.8444,
    },
    hasMap: siteConfig.location.directionsUrl,
    areaServed: [
      { '@type': 'City', name: 'Lapel, IN' },
      { '@type': 'City', name: 'Anderson, IN' },
      { '@type': 'City', name: 'Pendleton, IN' },
      { '@type': 'City', name: 'Noblesville, IN' },
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Sunday',
        opens: '09:00',
        closes: '09:55',
        description: 'Sunday Small Groups for all ages',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Sunday',
        opens: '10:45',
        closes: '12:00',
        description: 'Sunday Morning Worship Service (In-person and Online)',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Wednesday',
        opens: '18:00',
        closes: '19:30',
        description: 'Wednesday Classes, Kids Club, Amped Teens, and Student Hot Meals',
      },
    ],
    sameAs: [
      siteConfig.socials.facebook,
      siteConfig.socials.instagram,
      siteConfig.location.directionsUrl,
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: siteConfig.googleReviews.rating,
      reviewCount: siteConfig.googleReviews.count,
      bestRating: '5',
    },
  };
}

function setMetaTag(attrName: 'name' | 'property', attrValue: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function usePageMeta({ title, description, canonicalPath, jsonLd }: PageMetaOptions) {
  useEffect(() => {
    document.title = title;

    const canonicalUrl = `https://www.lapeldaybreak.com${canonicalPath}`;
    setMetaTag('name', 'description', description);
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:type', 'website');

    let linkCanonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.rel = 'canonical';
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.href = canonicalUrl;

    const existingPageJsonLd = document.querySelector<HTMLScriptElement>(
      'script[type="application/ld+json"][data-page-seo="true"]'
    );
    if (jsonLd) {
      const script = existingPageJsonLd ?? document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-page-seo', 'true');
      script.textContent = JSON.stringify(jsonLd);
      if (!existingPageJsonLd) {
        document.head.appendChild(script);
      }
    } else if (existingPageJsonLd) {
      existingPageJsonLd.remove();
    }
  }, [title, description, canonicalPath, jsonLd]);
}
