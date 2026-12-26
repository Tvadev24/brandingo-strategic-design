/**
 * Photography (Unsplash licence — free for commercial use). Kept in one place so images can be
 * swapped for the company's own photos later without touching components.
 */
const u = (id: string, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;

/** Responsive srcset for an Unsplash image URL. */
export function srcSet(url: string, widths = [480, 800, 1200, 1600]) {
  if (!url.includes('images.unsplash.com')) return undefined;
  return widths.map((w) => `${url.replace(/([?&])w=\d+/, `$1w=${w}`)} ${w}w`).join(', ');
}

export const images = {
  teamTable: u('1522071820081-009f0129c71c'),
  pairProgramming: u('1551434678-e076c223a692'),
  collaboration: u('1531482615713-2afd69097998'),
  openOffice: u('1559136555-9303baea8ebd'),
  officeNight: u('1606857521015-7f9fcf423740'),
  teamMeeting: u('1521737604893-d14cc237f11d'),
  workshop: u('1552664730-d307ca884978'),
  hackathon: u('1504384764586-bb4cdc1707b0'),
  boardroom: u('1542744173-8e7e53415bb0'),
  deskTopView: u('1519389950473-47ba0277781c'),
  darkLaptop: u('1531297484001-80022131f5a1'),
  circuit: u('1550751827-4bd374c3f58b'),
  codeScreen: u('1555066931-4365d14bab8c'),
  laptopCode: u('1517694712202-14dd9538aa97'),
  dashboard: u('1551288049-bebda4e38f71'),
  workspace: u('1496171367470-9ed9a91ea931'),
  focusedWork: u('1553877522-43269d4ea984'),
  consult: u('1600880292203-757bb62b4baf'),
  serverRoom: u('1558494949-ef010cbdcc31'),
  typing: u('1486312338219-ce68d2c6f44d'),
  earthNetwork: u('1451187580459-43490279c0fa'),
  analyticsLaptop: u('1460925895917-afdab827c52f'),
  codeDesk: u('1498050108023-c5249f4df085'),
  reportLaptop: u('1504868584819-f8e8b4b6d7e3'),
  phoneApps: u('1512941937669-90a1b58e7e9c'),
  meetingDiscuss: u('1517245386807-bb43f82c33c4'),
  teamLaptops: u('1522202176988-66273c2fd55f'),
  planningBoard: u('1531403009284-440f080d1e12'),
  networkCables: u('1544197150-b99a580bb7a8'),
  developerDark: u('1550439062-609e1531270e'),
  phoneHand: u('1555774698-0b77e0d5fac6'),
  retailCheckout: u('1556742049-0cfed4f6a45d'),
  teamTalk: u('1556761175-5973dc0f32e7'),
  deviceTesting: u('1563986768609-322da13575f3'),
  dataTunnel: u('1568952433726-3896e3881c65'),
  tabletUser: u('1573164713714-d95e436ab8d6'),
  wireframeSketch: u('1581291518857-4e27b48ff24e'),
  tabletWireframe: u('1586717791821-3f44a563fa4c'),
  codeLaptop: u('1587620962725-abab7fe55159'),
  teamHands: u('1600880292089-90a7e086ee0c'),
  codeDark: u('1607799279861-4dd421887fb3'),
  aiConcept: u('1677442136019-21780ecad995'),
  citySkyline: u('1514565131-fce0801e5785'),
  cityDaylight: u('1477959858617-67f85cf4f1df', 2000),
  /** Brandingo-branded desk scene, navy-lit, logo on the mug (built from an Unsplash photo) */
  featureWorkspace: '/images/feature-workspace.webp',

  /* ─── Design studio ──────────────────────────────────────────────────────
     Brand, identity and design-practice photography. Every id below was
     fetched and checked before being added. */
  colorSwatches: u('1561070791-2526d30994b5'),
  designBooks: u('1658863025658-4a259cc68fc9'),
  materialSamples: u('1716471330463-f475b00f0506'),
  designSystem: u('1558655146-d09347e92766'),
  designerDesk: u('1572044162444-ad60f128bdea'),
  logoSketching: u('1611241893603-3c359704e0ee'),
  studioArtist: u('1744686909434-fd158fca1c35'),
  creativeSuite: u('1626785774573-4b799315345d'),
  brandCollateral: u('1636247499734-893da2bcfc1c'),
  strategySession: u('1758873272540-439a105db676'),
  brandIdentityDesk: u('1548094990-c16ca90f1f0d'),
  creativeStudioNight: u('1626785774625-ddcddc3445e9'),
  paletteMonitor: u('1690228254548-31ef53e40cd1'),
  typographyWork: u('1613909207039-6b173b755cc1'),
  exhibitionWall: u('1780328863518-59a2105192ac'),
  brandStationery: u('1763705857736-2b4f16a33758'),
  creativeLaptop: u('1519408469771-2586093c3f14'),
  logoDesignScreen: u('1776278806688-64ef6a7e2cc5'),
};

type ImageKey = keyof typeof images;
const pick = (...keys: ImageKey[]) => keys.map((k) => images[k]);

/** Supporting photographs for each service page (overview, features and FAQ). */
const SERVICE_GALLERY: Record<string, string[]> = {
  'website-development': pick('codeLaptop', 'analyticsLaptop', 'deviceTesting'),
  'custom-software-development': pick('developerDark', 'codeDark', 'planningBoard'),
  'mobile-app-development': pick('phoneHand', 'tabletUser', 'wireframeSketch'),
  'ui-ux-design': pick('designSystem', 'typographyWork', 'logoDesignScreen'),
  'e-commerce-development': pick('retailCheckout', 'phoneApps', 'analyticsLaptop'),
  'digital-marketing': pick('brandCollateral', 'strategySession', 'reportLaptop'),
  'seo-services': pick('analyticsLaptop', 'codeDesk', 'teamTalk'),
  'ai-machine-learning': pick('aiConcept', 'dataTunnel', 'developerDark'),
  'cloud-solutions': pick('earthNetwork', 'networkCables', 'featureWorkspace'),
  'api-development-integration': pick('networkCables', 'codeLaptop', 'dataTunnel'),
  'it-consulting': pick('teamTalk', 'meetingDiscuss', 'planningBoard'),
  'maintenance-support': pick('deviceTesting', 'teamHands', 'featureWorkspace'),
};

export const serviceGallery = (slug: string) => SERVICE_GALLERY[slug] ?? pick('designerDesk', 'strategySession', 'brandIdentityDesk');
