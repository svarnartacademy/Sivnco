import Link from 'next/link';
import styles from './JusAmazinVisualStory.module.css';

const root = '/images/jusamazin/visual-stories/';
const media = {
  range: ['Jus’Amazin jar, snack bar, atta pouch and almond drink in a four-panel range composition', 'Range render · jars, bars, pouches and drink'],
  'jar-system': ['Peanut, almond and dark chocolate nut-butter jars in two package sizes', 'Jar family · three front renders, two sizes'],
  'label-proof': ['Flattened 325 g peanut butter label showing the front panel and surrounding print artwork', '325 g peanut butter · print artwork'],
  'bar-stage': ['Styled Desi Energy Bar presentation render', 'Desi Energy Bar · campaign composition'],
  'bar-camera': ['A Jus’Amazin peanut chikki bar photographed as a 3D presentation render', 'Peanut chikki · pack presentation'],
  'bar-alt': ['Alternate styled Desi Energy Bar presentation render', 'Desi Energy Bar · alternate composition'],
  'plant-drink': ['Front and back of the 30-Second Almond Drink bottle and sachet', '30-Second Almond Drink · front and back'],
  'gift-all': ['An assortment of Jus’Amazin festive packaging rendered together', 'Festive gifting · assortment render'],
  'gift-purple': ['Purple festive gift box and its chocolate assortment', 'Festive gifting · purple box and chocolates'],
  'gift-window': ['Gift boxes with a window displaying the packed assortment', 'Festive gifting · windowed box'],
  fleet: ['Jus’Amazin assortment artwork alongside a photograph of the graphics installed at an outdoor stall', 'Events · product artwork and installed stall'],
  'fleet-side': ['Product grouping and ingredient graphics composed for vehicle-side artwork', 'Fleet graphics · artwork study'],
  retail: ['Jus’Amazin floor-standing retail display', 'Retail · floor-standing display'],
  'pancake-range': ['Natural, chocolate and berry pancake mix pouches pictured together', 'Pancake mix · Natural, Choco Delight and Berry Blast'],
  'mom-pack': ['Front and back view of the Mom2B bar wrapper', 'Mom2B · front and back'],
  'format-range': ['Gluten-free atta, quinoa and a one-kilogram nut-butter tub', 'Format study · pouches and tub'],
  'snack-range': ['Don’t Be Hangry snack pouch and peanut chikki wrapper', 'Snack packaging · pouch and bar'],
};

const stories = {
  overview: {
    title: 'From one pack to a whole shelf.',
    copy: 'Follow the design from a label to a range, from a campaign still to a gift box, and from retail fixtures to a branded vehicle. Each format makes a different demand on the same brand.',
    main: 'jar-system', supporting: ['bar-stage', 'label-proof'], theme: 'saffron',
    links: [['Packaging system', '/jusamazin/core-packaging'], ['Campaigns', '/campaigns'], ['3D pack studio', '/jusamazin/3d-pack-render']],
  },
  packaging: {
    title: 'What stays fixed. What changes by SKU.',
    copy: 'Start with the jar family. The brand and product names carry a consistent order while colour distinguishes the variants. The flat label shows how the same artwork wraps around the pack. The pouches and tub test that hierarchy at different scales.',
    main: 'jar-system', supporting: ['label-proof', 'format-range'], theme: 'olive',
    links: [['Jar family', '/jusamazin/jars'], ['Inspect the 3D formats', '/jusamazin/3d-pack-render']],
  },
  jars: {
    title: 'Three variants, one jar architecture.',
    copy: 'Compare peanut, almond and chocolate side by side. Then look at the print artwork to see what the front-of-pack render leaves out: the information that needs to read as the jar turns.',
    main: 'jar-system', supporting: ['label-proof'], theme: 'saffron',
    links: [['Packaging system', '/jusamazin/core-packaging']],
  },
  campaigns: {
    title: 'Three briefs. Three visual responses.',
    copy: 'The almond drink needs its format explained at a glance. Desi Energy Bar makes colour and attitude do the work. Festive gifting gives the box and its contents the space to be read together.',
    main: 'bar-stage', supporting: ['plant-drink', 'gift-all'], theme: 'blue',
    links: [['Desi Energy Bar', '/jusamazin/desi-energy-bar'], ['Festive gifting', '/jusamazin/gifting']],
  },
  desi: {
    title: 'From wrapper to campaign frame.',
    copy: 'Read the wrapper on its own, then see what changes when it becomes part of a styled scene. The presentation renders make room for the product personality while keeping the name and artwork visible.',
    main: 'bar-stage', supporting: ['bar-camera', 'bar-alt'], theme: 'blue',
    links: [['Campaigns', '/campaigns'], ['3D pack studio', '/jusamazin/3d-pack-render']],
  },
  gifting: {
    title: 'The reveal is part of the design.',
    copy: 'The assortment shows how the collection reads at a distance. Up close, a purple gift box and a windowed pack show two ways of presenting the contents: arranging individual pieces or framing them through the packaging.',
    main: 'gift-all', supporting: ['gift-purple', 'gift-window'], theme: 'plum',
    links: [['Retail and spatial design', '/jusamazin/retail-pos']],
  },
  retail: {
    title: 'The brand leaves the shelf.',
    copy: 'At fixture scale the product range needs an organised destination. On a vehicle the same identity has to read from the side and in passing. The retail fixture, stall photograph and fleet-side artwork study show how the artwork changes with the surface.',
    main: 'fleet', supporting: ['retail', 'fleet-side'], theme: 'saffron',
    links: [['See the full brand system', '/jusamazin']],
  },
  spatial: {
    title: 'Flat artwork, rendered pack, live model.',
    copy: 'Compare the flat print artwork with packaging renders and then rotate the models in the studio below. The three views answer different questions about information, silhouette and how the label sits on the volume.',
    main: 'range', supporting: ['label-proof', 'bar-camera'], theme: 'olive',
    links: [['Open the interactive studio', '/jusamazin/3d-pack-render#pack-studio']],
  },
  lilstars: {
    title: 'A pancake range children can recognise.',
    copy: 'Natural, Choco Delight and Berry Blast keep the same hierarchy while changing the visual flavour cues. The three new front renders make the variant differences legible together.',
    main: 'pancake-range', supporting: [], theme: 'plum',
    links: [['See the wider packaging system', '/jusamazin/core-packaging']],
  },
  mom: {
    title: 'The promise on the front. The information on the back.',
    copy: 'The two rendered sides show how the Mom2B wrapper shifts from product recognition to the functional detail a shopper can read in hand.',
    main: 'mom-pack', supporting: [], theme: 'plum',
    links: [['See the wider packaging system', '/jusamazin/core-packaging']],
  },
  snacks: {
    title: 'Two formats for the same impulse moment.',
    copy: 'A snack pouch and a bar wrapper have different proportions and viewing distances. The presentation puts their front-of-pack choices side by side.',
    main: 'snack-range', supporting: ['bar-camera'], theme: 'saffron',
    links: [['Desi Energy Bar', '/jusamazin/desi-energy-bar']],
  },
  superfoods: {
    title: 'The range has to hold across formats.',
    copy: 'The atta and quinoa pouches take different amounts of space on shelf. The tub broadens the comparison and shows how the brand’s visual hierarchy adapts to a rigid format.',
    main: 'format-range', supporting: [], theme: 'olive',
    links: [['Packaging system', '/jusamazin/core-packaging']],
  },
  marketing: {
    title: 'A pack becomes a story when the format is clear.',
    copy: 'The bottle-and-sachet render explains what comes with the almond drink. The styled bar scene and retail fixture show how the same portfolio moves from product explanation to campaign and point of sale.',
    main: 'plant-drink', supporting: ['bar-stage', 'retail'], theme: 'olive',
    links: [['Campaigns', '/campaigns'], ['Retail and spatial design', '/jusamazin/retail-pos']],
  },
};

function VisualFigure({ name, lead = false, eager = false }) {
  const [alt, caption] = media[name];
  return (
    <figure className={lead ? styles.lead : styles.detail}>
      <div className={styles.imageFrame}>
        <img src={root + name + '.webp'} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function JusAmazinHeroVisual() {
  return (
    <div className={styles.heroVisual}>
      <VisualFigure name="range" lead eager />
    </div>
  );
}

export default function JusAmazinVisualStory({ chapter }) {
  const story = stories[chapter];
  if (!story) return null;
  const headingId = 'jusamazin-visual-' + chapter;
  return (
    <section className={styles.story + ' ' + styles[story.theme]} aria-labelledby={headingId}>
      <div className={styles.inner}>
        <header className={styles.intro}>
          <h2 id={headingId}>{story.title}</h2>
          <p>{story.copy}</p>
        </header>
        <div className={styles.layout}>
          <VisualFigure name={story.main} lead />
          {story.supporting.length > 0 && (
            <div className={styles.details}>
              {story.supporting.map(name => <VisualFigure key={name} name={name} />)}
            </div>
          )}
        </div>
        {story.links.length > 0 && (
          <nav className={styles.links} aria-label="Related Jus’Amazin case studies">
            {story.links.map(([label, href]) => <Link key={href} href={href}>{label} <span aria-hidden="true">↗</span></Link>)}
          </nav>
        )}
      </div>
    </section>
  );
}
