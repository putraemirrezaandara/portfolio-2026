// All of the site's text content lives here, so it can be edited in one place.

// The public address of the site. Also written in index.html, public/sitemap.xml and public/robots.txt.
export const SITE_URL = 'https://putra-andara.vercel.app';

export const EMAIL = 'putraemirrezaandara@gmail.com';
export const LOCATION = 'West Jakarta, Indonesia';
export const ROLE = 'Senior UX & 3D Designer';
export const EXPERIENCE = '5+ years';

export const SOCIALS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/putra-emirreza-andara' },
  { label: 'Sketchfab', href: 'https://sketchfab.com/putraemirrezaa' },
  { label: 'GitHub', href: 'https://github.com/putraemirrezaandara' },
];

const SKETCHFAB = 'https://sketchfab.com/putraemirrezaa';
const OTJOEH = 'https://res.cloudinary.com/putraemirreza/image/upload/q_auto,f_auto,w_2000/v1779289545/OTJOEH_COFFEE_0.75x_jaxu0y.png';
// The viewer reuses the slide's image, so it opens instantly from the browser cache.
const OTJOEH_FULL = OTJOEH;

export const MARQUEE_SKILLS = [
  'UX Design',
  'UI Design',
  '3D Visualisation',
  'Interactive Web 3D',
  'Branding',
  'Motion Graphics',
];

export const STATS = [
  { value: '5+', label: 'Years of experience' },
  { value: '300+', label: '3D assets produced' },
];

// A link is one of:
//   { href: '/page' }                     → page inside this site
//   { href: 'https://…', external: true } → opens in a new tab
//   { image: 'https://…', imageTitle }    → opens the image in the on-page viewer
export const SERVICES = [
  {
    title: 'UX / UI Design',
    icon: '/assets/imgs/serv-icons/3.png',
    tags: ['User flows', 'Wireframing', 'Prototyping', 'Design systems'],
    text: 'I map user flows, wireframe and design the UI for web and mobile products in Figma, then hand developers reusable components they can build from.',
    link: { href: '/ui-ux' },
  },
  {
    title: '3D Design',
    icon: '/assets/imgs/serv-icons/4.png',
    tags: ['3D modelling', 'Rendering', 'Interactive web 3D'],
    text: 'I have made 300+ 3D assets for product pages and marketing. Some are interactive 3D views on the website, so shoppers can look a product over before they buy.',
    link: { href: SKETCHFAB, external: true },
  },
  {
    title: 'Visual Design',
    icon: '/assets/imgs/serv-icons/5.png',
    tags: ['Branding', 'Motion graphics', 'Social & e-commerce'],
    text: 'Branding and campaign work for clients: social media content, e-commerce visuals, motion graphics and print.',
    link: { image: OTJOEH_FULL, imageTitle: 'OTJOEH Coffee branding' },
  },
];

export const TOOLS = [
  'Figma',
  'Adobe XD',
  'Blender',
  '3ds Max',
  'Photoshop',
  'Illustrator',
  'After Effects',
  'Premiere Pro',
];

export const WORK_CATEGORIES = [
  {
    title: 'UI / UX',
    subTitle: 'Design',
    label: '3 live websites',
    img: '/assets/imgs/site/uiux-sohnne.jpg',
    link: { href: '/ui-ux' },
  },
  {
    title: 'Graphic',
    subTitle: 'Design',
    label: 'Branding & social',
    img: OTJOEH,
    link: { image: OTJOEH_FULL, imageTitle: 'OTJOEH Coffee branding' },
  },
  {
    title: '3D',
    subTitle: 'Design',
    label: 'Product models on Sketchfab',
    img: 'https://media.sketchfab.com/models/d506ef87065542b38b0b3179b27106eb/thumbnails/6802ddf3a2204e93ae7d75010a2ce60c/a34cec021d3940cd85807803efdd9d3b.jpeg',
    link: { href: SKETCHFAB, external: true },
  },
];

export const JOBS = [
  {
    role: 'Senior UI/UX & 3D Designer',
    company: 'PT. Equinox Technology Indonesia',
    period: 'Aug 2023 - Present',
    note: 'UX for web and mobile products, plus the 3D models and interactive 3D views on the website.',
  },
  {
    role: 'Graphic Designer (Freelance)',
    company: 'Mevion Design',
    period: 'May 2023 - Jul 2023',
    note: 'Social, e-commerce and promotional design for a Malaysia-based creative agency.',
  },
  {
    role: 'Graphic Designer',
    company: 'PT. Sanes Haratis Art Production',
    period: 'Aug 2019 - Apr 2023',
    note: 'Branding, digital marketing, motion graphics, video and print for client projects.',
  },
];

export const EDUCATION = {
  role: 'Diploma III, Finance and Banking',
  company: 'Siliwangi University',
  period: 'Aug 2018 - Jul 2021',
  note: 'I taught myself design while studying and was working as a designer before I graduated.',
};

export const UIUX_PROJECTS = [
  {
    name: 'Sohnne',
    type: 'E-commerce · Furniture',
    group: 'furniture',
    img: '/assets/imgs/site/uiux-sohnne.jpg',
    href: 'https://sohnne.com/',
  },
  {
    name: 'Enigwatch',
    type: 'E-commerce · Watch storage',
    group: 'luxury',
    img: '/assets/imgs/site/uiux-enigwatch.jpg',
    href: 'https://enigwatch.com/',
  },
  {
    name: 'Sofatica',
    type: 'E-commerce · Furniture',
    group: 'furniture',
    img: '/assets/imgs/site/uiux-sofatica.jpg',
    href: 'https://sofatica.com/',
  },
];

export const UIUX_FILTERS = [
  { key: '*', label: 'All' },
  { key: 'furniture', label: 'Furniture' },
  { key: 'luxury', label: 'Luxury' },
];
