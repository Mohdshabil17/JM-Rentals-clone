import { useEffect, useState } from 'react';
import HeroBanner from '../components/sections/HeroBanner';
import PartnershipsStrip from '../components/sections/PartnershipsStrip';
import SplitSection from '../components/sections/SplitSection';
import FullBleedMedia from '../components/sections/FullBleedMedia';
import DividerBand from '../components/sections/DividerBand';
import TabbedFeature from '../components/sections/TabbedFeature';
import VisionStrip from '../components/sections/VisionStrip';
import { getPartners } from '../services/partnersService';
import { PLACEHOLDER, PARTNER_LOGOS, VISION_LOGOS } from '../utils/constants';

export default function Home() {
  const [partnerLogos, setPartnerLogos] = useState(PARTNER_LOGOS);
  const [visionLogos, setVisionLogos] = useState(VISION_LOGOS);

  useEffect(() => {
    getPartners('partnership')
      .then((data) => data.length && setPartnerLogos(data.map((p) => ({ name: p.name, logoUrl: p.logo_url, websiteUrl: p.website_url }))))
      .catch(() => {});
    getPartners('vision_2030')
      .then((data) => data.length && setVisionLogos(data.map((p) => ({ name: p.name, logoUrl: p.logo_url, websiteUrl: p.website_url }))))
      .catch(() => {});
  }, []);

  return (
    <>
      <HeroBanner
        backgroundImage={PLACEHOLDER.hero}
        eyebrow="Trusted Across the Kingdom"
        title="Powering Projects with"
        highlight="Reliable Rentals and Services"
        ctaLabel="Discover More"
        ctaTo="/services"
      />

      <PartnershipsStrip logos={partnerLogos} />

      <SplitSection
        eyebrow="JM Rentals"
        title="Driving Excellence in Equipment"
        highlight="and Workforce Solutions"
        body="JM Rentals is a leading provider of heavy equipment, manpower, and transportation services in Saudi Arabia. With a commitment to quality, safety, and operational efficiency, we support projects of all sizes across the construction, industrial, and infrastructure sectors."
        stats={[{ label: 'Oil & Gas' }, { label: 'Construction' }, { label: 'Petrochemical' }, { label: 'Infrastructure' }]}
        ctaLabel="About More"
        ctaTo="/about"
        image={PLACEHOLDER.about}
      />

      <FullBleedMedia image={PLACEHOLDER.fullBleed} height="55vh" />

      <DividerBand height={72} />

      <TabbedFeature
        eyebrow="Why Choose Us"
        title="Proven Track Record of Driving"
        highlight="Digital Transformation"
        tabs={[
          {
            label: 'HSE Policy',
            content: (
              <p>
                Health, Safety, and Environment sit at the center of every operation — from
                pre-mobilization equipment inspection to on-site supervision, our HSE framework
                is aligned with international standards and client-specific requirements.
              </p>
            ),
          },
          {
            label: 'Sustainability',
            content: (
              <p>
                We minimize environmental impact through fuel-efficient equipment, reduced
                emissions, and responsible resource use across every project we support.
              </p>
            ),
          },
          {
            label: 'Our Quality',
            content: (
              <p>
                A rigorously maintained fleet, certified operators, and continuous quality audits
                ensure every rental meets the demands of large-scale industrial projects.
              </p>
            ),
          },
        ]}
      />

      <SplitSection
        eyebrow="Sustainability"
        title="Responsible Operations for a"
        highlight="Sustainable Future"
        body="Sustainability is a core value at JM Rentals. We strive to minimize environmental impact by maintaining fuel-efficient equipment, reducing emissions, and promoting responsible resource use — supporting long-term environmental protection while enabling clients to meet modern project and regulatory requirements."
        stats={[{ label: 'Sustainable Future' }, { label: 'Ensures Minimal Waste' }]}
        ctaLabel="About More"
        ctaTo="/about"
        image={PLACEHOLDER.sustainability}
        reverse
      />

      <FullBleedMedia
        image={PLACEHOLDER.fullBleed}
        height="60vh"
        caption="Proven Track Record of Driving Digital Transformation"
      />

      <VisionStrip
        title="Saudi Vision 2030"
        highlight="Mega-Projects Transforming The Kingdom's Bright Future"
        logos={visionLogos}
      />
    </>
  );
}
