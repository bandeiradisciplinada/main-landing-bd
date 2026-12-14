import React from 'react';

export interface SoftwareAppSchemaProps {
  name: string;
  description: string;
  url: string;
  applicationCategory: string;
  operatingSystem?: string;
  image?: string;
  offers?: {
    price: string;
    priceCurrency: string;
  };
  features?: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface JobPostingProps {
  title: string;
  description: string;
  datePosted?: string;
  employmentType?: string;
  hiringOrganizationName?: string;
  jobLocation?: string;
}

export const JsonLd: React.FC<{
  data: Record<string, any> | Record<string, any>[];
}> = ({ data }) => {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
};

export const getOrganizationSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': 'https://bandeiradisciplinada.com/#organization',
  name: 'Bandeira Disciplinada',
  legalName: 'BANDEIRA DISCIPLINADA, UNIPESSOAL LDA',
  alternateName: ['BD AI Studio', 'Bandeira Disciplinada Lda'],
  url: 'https://bandeiradisciplinada.com',
  logo: 'https://bandeiradisciplinada.com/assets/images/logo.png',
  image: 'https://bandeiradisciplinada.com/assets/images/happyTeam.jpg',
  description:
    'Bandeira Disciplinada is a Lisbon-based AI software studio and certified startup under Portuguese Law n.º 21/2023, specializing in applied AI engineering, career orientation (DestinAI), and AI-assisted job application workflows (JobJa).',
  taxID: '517312646',
  foundingDate: '2023-01',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Lisbon',
    addressRegion: 'Lisbon',
    addressCountry: 'PT',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: '38.7223',
    longitude: '-9.1393',
  },
  areaServed: [
    {
      '@type': 'Country',
      name: 'Portugal',
    },
    {
      '@type': 'AdministrativeArea',
      name: 'European Union',
    },
    {
      '@type': 'AdministrativeArea',
      name: 'Worldwide',
    },
  ],
  award:
    'Certified Startup by Startup Portugal (Law n.º 21/2023, Process No. 3546911)',
  contactPoint: {
    '@type': 'ContactPoint',
    email: 'contact@bandeiradisciplinada.com',
    contactType: 'customer support',
    availableLanguage: ['English', 'Portuguese'],
  },
  sameAs: [
    'https://github.com/bandeiradisciplinada',
    'https://facebook.com/bandeiradisciplinada',
    'https://instagram.com/bandeiradisciplinada',
  ],
  knowsAbout: [
    'Artificial Intelligence',
    'Applied AI Engineering',
    'Machine Learning',
    'Natural Language Processing',
    'Fine-tuned LLMs',
    'Vector Similarity Search',
    'European ESCO Taxonomy',
    'Career Navigation',
    'Portuguese Language AI',
    'OCR Transformer Models',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Bandeira Disciplinada Software Products',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'SoftwareApplication',
          name: 'JobJa',
          url: 'https://jobja.org',
          description:
            'AI-assisted job application workspace for importing job postings, tailoring resumes and cover letters, preparing for interviews, and tracking applications.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'SoftwareApplication',
          name: 'DestinAI',
          url: 'https://destinai.org',
          description:
            'AI-powered career orientation and skills intelligence platform built on the European ESCO taxonomy across 3,000+ occupations and 13,000+ skills.',
        },
      },
      /*
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'SoftwareApplication',
          name: 'ZeroG',
          url: 'https://zerog.work',
          description:
            'Mobile gamified spaced-repetition learning application.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'SoftwareApplication',
          name: 'SubFlow',
          url: 'https://subflow.work',
          description:
            'Privacy-first client-side video subtitle and translation studio.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'SoftwareApplication',
          name: 'PlusTime',
          url: 'https://plustime.watch',
          description:
            'Smart entertainment and streaming scheduling assistant.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'SoftwareApplication',
          name: 'Portugal Tools Hub (PTHub)',
          url: 'https://pthub.me',
          description:
            'Portuguese salary, tax (IRS/IMI), and civic calculation suite.',
        },
      },
      */
    ],
  },
});

export const getWebSiteSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': 'https://bandeiradisciplinada.com/#website',
  name: 'Bandeira Disciplinada',
  url: 'https://bandeiradisciplinada.com',
  description:
    'Making a positive impact through AI software solutions, career tools, and education.',
  publisher: {
    '@id': 'https://bandeiradisciplinada.com/#organization',
  },
  inLanguage: 'en',
});

export const getSoftwareAppSchema = (props: SoftwareAppSchemaProps) => ({
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: props.name,
  description: props.description,
  url: props.url,
  applicationCategory: props.applicationCategory,
  operatingSystem: props.operatingSystem || 'Web, iOS, Android',
  image: props.image
    ? props.image.startsWith('http')
      ? props.image
      : `https://bandeiradisciplinada.com${props.image}`
    : undefined,
  author: {
    '@type': 'Organization',
    name: 'Bandeira Disciplinada',
    url: 'https://bandeiradisciplinada.com',
  },
  offers: props.offers
    ? {
        '@type': 'Offer',
        price: props.offers.price,
        priceCurrency: props.offers.priceCurrency,
      }
    : {
        '@type': 'Offer',
        price: '0.00',
        priceCurrency: 'EUR',
      },
  featureList: props.features ? props.features.join(', ') : undefined,
});

export const getBreadcrumbSchema = (
  items: { name: string; url: string }[],
) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: item.url.startsWith('http')
      ? item.url
      : `https://bandeiradisciplinada.com${item.url}`,
  })),
});

export const getFAQSchema = (faqs: FAQItem[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
});

export const getJobPostingSchema = (job: JobPostingProps) => ({
  '@context': 'https://schema.org',
  '@type': 'JobPosting',
  title: job.title,
  description: job.description,
  datePosted: job.datePosted || '2026-08-01',
  employmentType: job.employmentType || 'FULL_TIME',
  hiringOrganization: {
    '@type': 'Organization',
    name: job.hiringOrganizationName || 'Bandeira Disciplinada',
    sameAs: 'https://bandeiradisciplinada.com',
    logo: 'https://bandeiradisciplinada.com/assets/images/logo.png',
  },
  jobLocation: {
    '@type': 'Place',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Lisbon',
      addressRegion: 'Lisbon',
      addressCountry: 'PT',
    },
  },
});
