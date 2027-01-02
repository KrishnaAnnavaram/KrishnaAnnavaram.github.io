import { PrintHero } from '@/components/home/PrintHero'
import { WhatIDo } from '@/components/home/WhatIDo'
import { FraudGame } from '@/components/home/FraudGame'
import { Journey } from '@/components/home/Journey'
import { OffTheClock } from '@/components/home/OffTheClock'
import { ContactCTA } from '@/components/home/ContactCTA'
import { profile } from '@/data/profile'
import { experience } from '@/data/experience'
import { featuredProjects } from '@/data/projects'

/**
 * Person + ItemList structured data, built from the same source the pages
 * render so the two can never disagree.
 */
function JsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${profile.siteUrl}/#person`,
        name: profile.name,
        jobTitle: profile.role,
        image: `${profile.siteUrl}${profile.photos[0].src}.jpg`,
        url: profile.siteUrl,
        email: `mailto:${profile.socials.email}`,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Denton',
          addressRegion: 'TX',
          addressCountry: 'US',
        },
        sameAs: [profile.socials.linkedin, profile.socials.github],
        worksFor: { '@type': 'Organization', name: experience[0].company },
        alumniOf: profile.education.map((e) => ({
          '@type': 'CollegeOrUniversity',
          name: e.institution,
        })),
        knowsAbout: [
          'Agentic AI',
          'Multi-agent systems',
          'Model Context Protocol',
          'Retrieval-Augmented Generation',
          'Large Language Models',
          'Legacy modernisation',
          'Reverse engineering',
          'LLM evaluation',
          'Natural Language Processing',
        ],
      },
      {
        '@type': 'ItemList',
        '@id': `${profile.siteUrl}/#featured-projects`,
        name: 'Featured systems',
        itemListElement: featuredProjects.map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'SoftwareSourceCode',
            name: p.name,
            description: p.tagline,
            url: `${profile.siteUrl}/projects/${p.slug}/`,
            author: { '@id': `${profile.siteUrl}/#person` },
          },
        })),
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}

export default function HomePage() {
  return (
    <>
      <JsonLd />
      <PrintHero />
      <WhatIDo />
      <FraudGame />
      <section aria-labelledby="journey-title" className="bg-sunken">
        <div className="page-x mx-auto max-w-page py-20 sm:py-28">
          <h2 id="journey-title" className="display text-[clamp(2.6rem,6vw,5rem)] text-ink">
            How I got here
          </h2>
          <div className="mt-8">
            <Journey />
          </div>
        </div>
      </section>
      <OffTheClock />
      <ContactCTA />
    </>
  )
}
