import { PROFILE as P, STORYBOARDS } from './portfolioData.js';

export const PROFILE = {
  name: P.formal,
  email: P.email,
  phone: P.phone,
  summary: P.summary,
  skills: P.skills,
  roles: P.roles,
  additional: P.additional,
  education: P.education
};

export const PROJECTS = {
  deb: {
    title: 'Desi Energy Bar — concept to commercial packaging',
    href: '/jusamazin/desi-energy-bar',
    image: STORYBOARDS.deb.heroImage,
    scope: 'Retail Study / Character Illustration / Rotogravure Packaging',
    description:
      'Used a 25-store Bengaluru retail study to develop “Structured Chaos”: high-contrast blue, Indian street-play references, hand-drawn characters and clear product information. Extended the concept into wrappers, counter dispensers and physical colour tests.'
  },
  system: {
    title: 'Packaging architecture & Universal Master Pouch',
    href: '/jusamazin/core-packaging',
    image: STORYBOARDS.coreSystem.heroImage,
    scope: 'Range Architecture / Alignment Guides / Multi-Variant Rollout',
    description:
      'Created modular front/back labels and printed alignment guides with operations and production colleagues (observational throughput: ~100 to 400–500 pouches/hour). Supported repeat common-pouch runs and an 80,000-pouch snack rollout.'
  },
  campaign: {
    title: '30-Second Almond Drink — packaging to moving image',
    href: '/campaigns#almond-milk',
    image: STORYBOARDS.almondDrink.heroPoster,
    scope: 'Campaign Concept / Script / 3D & Motion Direction',
    description:
      'Extended the product identity into comparison and kinetic-type films: concepts, scripts, storyboards, Blender renders, motion editing and sound. Developed related sachet, bottle and multipack communication.'
  },
  studio: {
    title: 'OG Mithai & Vedic Treats — independent concepts',
    href: '/in-house-designs',
    image: STORYBOARDS.rangeStudio.heroImage,
    scope: 'Concept & Unproduced Work / Luxury Packaging / 3D Visualisation',
    description:
      'Explored contrasting luxury and heritage brand worlds through rigid-box gifting, packaging graphics and Blender/interactive 3D visualisation.'
  }
};

export const VERSIONS = {
  packaging: {
    label: 'Brand & Packaging Design · Art Direction',
    file: 'H_P_Shivaraj_Brand_Packaging_Designer.pdf',
    intro: 'Brand and packaging design leadership, from retail insight and visual concept to the printed pack.',
    projects: ['deb', 'system', 'campaign', 'studio']
  },
  art: {
    label: 'Art Director — Brand & Packaging',
    file: 'H_P_Shivaraj_Art_Director.pdf',
    intro: 'Hands-on art direction across brand worlds, character illustration, packaging architecture and moving image.',
    projects: ['deb', 'campaign', 'system', 'studio']
  },
  visual: {
    label: 'Senior Visual & Packaging Designer',
    file: 'H_P_Shivaraj_Senior_Visual_Designer.pdf',
    intro: 'Visual systems across packaging architecture, motion campaigns, 3D product imagery and digital experiences.',
    projects: ['campaign', 'deb', 'system', 'studio']
  }
};
