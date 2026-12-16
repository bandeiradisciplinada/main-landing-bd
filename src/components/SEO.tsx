import React from 'react';
import Head from 'next/head';

interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
  ogType?: string;
  ogImage?: string;
  schemaData?: Record<string, any> | Record<string, any>[];
  noIndex?: boolean;
}

export const SEO: React.FC<SEOProps> = ({
  title,
  description = 'Bandeira Disciplinada is a certified Portuguese AI software studio developing applied AI platforms for career orientation, skills intelligence, and job application workflows.',
  canonical,
  ogType = 'website',
  ogImage = '/assets/images/happyTeam.jpg',
  schemaData,
  noIndex = false,
}) => {
  const siteName = 'Bandeira Disciplinada';
  const fullTitle = title
    ? `${title} | ${siteName}`
    : `${siteName} | Certified AI Software Studio & Innovation Lab`;

  const siteUrl = 'https://bandeiradisciplinada.com';
  const canonicalUrl = canonical
    ? canonical.startsWith('http')
      ? canonical
      : `${siteUrl}${canonical}`
    : siteUrl;

  const fullOgImage = ogImage.startsWith('http')
    ? ogImage
    : `${siteUrl}${ogImage}`;

  return (
    <Head>
      {/* Primary Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="title" content={fullTitle} />
      <meta name="description" content={description} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="application-name" content="Bandeira Disciplinada" />
      <meta name="author" content="BANDEIRA DISCIPLINADA, UNIPESSOAL LDA" />
      <meta
        name="keywords"
        content="Bandeira Disciplinada, JobJa, DestinAI, ESCO, AI Career Orientation, Skills Intelligence, AI Resume Builder, Applied AI Engineering, AI Portugal, Startup Portugal, Machine Learning"
      />

      {/* Robots */}
      <meta
        name="robots"
        content={
          noIndex
            ? 'noindex, nofollow'
            : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
        }
      />

      {/* Canonical Link */}
      <link rel="canonical" href={canonicalUrl} />

      {/* Geographic & Regional Search Tags */}
      <meta name="geo.region" content="PT-11" />
      <meta name="geo.placename" content="Lisbon, Portugal" />
      <meta name="geo.position" content="38.7223;-9.1393" />
      <meta name="ICBM" content="38.7223, -9.1393" />
      <meta name="country" content="Portugal" />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={fullOgImage} />
      <meta property="og:locale" content="en_US" />
      <meta property="og:locale:alternate" content="pt_PT" />

      {/* Twitter Cards */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={fullOgImage} />
      <meta name="twitter:creator" content="@bandeiradisciplinada" />

      {/* LLM & Machine Discovery References */}
      <link
        rel="alternate"
        type="text/plain"
        href="/llms.txt"
        title="LLM Context (llms.txt)"
      />
      <link
        rel="alternate"
        type="text/plain"
        href="/llms-full.txt"
        title="Full LLM Context (llms-full.txt)"
      />

      {/* Structured Data (JSON-LD) */}
      {schemaData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schemaData),
          }}
        />
      )}
    </Head>
  );
};

export default SEO;
