import Head from 'next/head';
import { useRouter } from 'next/router';
import pages from '../lib/seo-data.json';

export default function Seo() {
  const { pathname } = useRouter();
  const meta = pages[pathname] || pages['/'];
  const url = 'https://www.sivnco.in' + (pathname === '/' ? '/' : pathname);
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': 'https://www.sivnco.in/#person',
    name: 'H P Shivaraj Acharya',
    alternateName: ['H. P. Shivaraj', 'Shiv', 'SIVNCO'],
    url: 'https://www.sivnco.in/',
    jobTitle: 'Manager – Communication Design',
    alumniOf: {
      '@type': 'EducationalOrganization',
      name: 'Chamarajendra Academy of Visual Arts (CAVA), University of Mysore',
      award: 'University Gold Medalist & First Rank Topper (B.V.A. Applied Art)'
    },
    worksFor: {
      '@type': 'Organization',
      name: "Jus'Amazin Foods & Beverages Pvt Ltd"
    },
    knowsAbout: [
      'Brand design',
      'Packaging architecture',
      'Art direction',
      'Visual design',
      'Character illustration',
      '3D visualization',
      'Prepress & print production',
      'Rotogravure & offset printing'
    ],
    sameAs: [
      'https://www.linkedin.com/in/shivaraj-designer/',
      'https://www.instagram.com/sivnco.in/'
    ]
  };

  return (
    <Head>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      <link rel="canonical" href={url} />
      <link rel="icon" href="/favicon.ico" sizes="any" />
      <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      <meta property="og:type" content={pathname === '/' ? 'website' : 'article'} />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content="https://www.sivnco.in/images/thumbnail.jpg" />
      <meta property="og:image:alt" content="SIVNCO — Design Portfolio of H. P. Shivaraj" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={meta.title} />
      <meta name="twitter:description" content={meta.description} />
      <meta name="twitter:image" content="https://www.sivnco.in/images/thumbnail.jpg" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, '\\u003c') }}
      />
    </Head>
  );
}
