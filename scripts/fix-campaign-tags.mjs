import fs from 'node:fs';

let content = fs.readFileSync('pages/campaigns.js', 'utf8');

const map = {
  THE_IDENTITY_GAP: 'The Category Gap',
  VISUAL_FUSION_PLAYBOOK: 'Structured Chaos Strategy',
  CHROMATIC_BREAKTHROUGH: 'Lightning Blue Long-Range Presence',
  THE_MEDICINAL_TRAP: 'De-Clinicalizing Superfoods',
  THE_PUBLIC_PARK_PARADIGM: 'The Public Park Visual System',
  THE_UNIVERSAL_HACK: 'Universal Master Pouch Format',
  OPERATIONAL_ACCELERATION: 'Factory Alignment Speedup',
  STRUCTURAL_ERGONOMICS: 'Modular Box Architecture',
  CHROMATIC_SEGMENTATION: 'Ethnic vs Contemporary Gifting',
  METALLIC_PRECISION: 'Spot Gold Foil Calibration',
  MODULAR_RETAIL: 'Corporate Hamper Flexibility',
  TWO_TIER_SEMANTICS: 'Dual-Audience Communication',
  VISUAL_FLAVOR_MAP: 'Flavor Chromatic Coding',
  VEO_PROMPT_ARCHITECTURE: 'Generative Motion Direction',
  CROSS_FORMAT_SCALING: 'Sub-Brand Portfolio Cohesion',
  CAD_ENGINEERING: 'Structural Load Balancing',
  SPATIAL_SIGHTLINES: 'Sightline Optimization',
  CHECKOUT_CONVERSION: 'Checkout Impulse Merchandising',
  GLOBAL_EXHIBITIONS: 'International Trade Architecture'
};

for (const [k, v] of Object.entries(map)) {
  content = content.replace(new RegExp(`tag:\\s*['"]${k}['"]`, 'g'), `tag: '${v}'`);
}

fs.writeFileSync('pages/campaigns.js', content, 'utf8');
console.log('Replaced all uppercase tags in campaigns.js');
