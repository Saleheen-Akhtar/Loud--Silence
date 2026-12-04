export interface LanguageSkill {
  name: string;
  script: string;
  note: string;
}

export interface SocialLink {
  label: string;
  handle: string;
  url: string;
}

export interface ArtistProfile {
  name: string;
  realName: string;
  formerAlias: string;
  origin: string;
  areaCode: string;
  yearsActive: string;
  genres: string[];
  tagline: string;
  heroLabel: string;
  roles: string[];
  shortBio: string;
  narrativeArc: {
    act: string;
    title: string;
    copy: string;
  }[];
  languages: LanguageSkill[];
  audioPreview: {
    title: string;
    src: string;
    spotifyUrl: string;
  };
  portraits: {
    primary: string;
    performance: string;
  };
  socials: SocialLink[];
  contact: {
    email: string;
    upiId: string;
    upiName: string;
    location: string;
  };
}

export interface SignatureMoment {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  year: string;
  category: string;
  image: string;
  metric: string;
  href: string;
}

export interface CareerStat {
  id: string;
  value: string;
  label: string;
  detail: string;
}

export interface TrackRelease {
  id: number;
  slug: string;
  title: string;
  artists: string;
  recordType: 'Latest Single' | 'Lead Single' | 'Collaboration' | 'Cypher Anthem';
  releaseDate: string;
  year: string;
  duration: string;
  cover: string;
  spineBg: string;
  spineText: string;
  spineAccent: string;
  spotifyUrl: string;
  spotifyEmbedUrl: string;
  youtubeId?: string;
  languages: string;
  description: string;
}

export type ShowType =
  | 'Headline'
  | 'Support'
  | 'Festival'
  | 'Finalist'
  | 'Judge'
  | 'Panelist'
  | 'Battle League';

export interface ShowDossier {
  id: number;
  slug: string;
  dossierCode: string;
  title: string;
  subtitle: string;
  location: string;
  date: string;
  fullDate: string;
  attendees: string;
  type: ShowType;
  image: string;
  highlight: string;
}

export interface PressRecord {
  id: string;
  title: string;
  outlet: string;
  year: string;
  summary: string;
  url?: string;
}

export interface VideoVaultItem {
  id: string;
  youtubeId: string;
  title: string;
  subtitle: string;
  credits: string;
  year: string;
  tag: string;
  thumbnail: string;
}

export interface OffFieldPillar {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  tags: string[];
}

export interface CollaboratorCase {
  id: string;
  code: string;
  name: string;
  category: 'Brand' | 'Festival / Tour' | 'Collective' | 'Media';
  year: string;
  role: string;
  summary: string;
  image: string;
}

export interface SponsorshipTier {
  id: string;
  name: string;
  budget: string;
  alignment: string;
  note: string;
  deliverables: string[];
}

export interface JournalItem {
  slug: string;
  code: string;
  title: string;
  category: 'Music' | 'Live' | 'Press' | 'Cypher' | 'Visual';
  year: string;
  location: string;
  image: string;
  excerpt: string;
  body: string;
  tags: string[];
  externalUrl?: string;
}

export interface InquiryChannel {
  id: 'booking' | 'demo' | 'sponsor';
  code: string;
  title: string;
  subtitle: string;
  description: string;
  ctaLabel: string;
  email: string;
  responseSla: string;
  options: string[];
}

export const ARTIST_PROFILE: ArtistProfile = {
  name: 'Loud Silence',
  realName: 'Shubhankar Das',
  formerAlias: 'Mc Zombii',
  origin: 'Cottonpet, Bengaluru, India',
  areaCode: '080',
  yearsActive: '2014 – Present',
  genres: [
    'Hip-Hop',
    'Trap-Metal',
    'Boom Bap',
    'Drill',
    'Lo-Fi',
    'Multilingual Rap',
    'Battle Rap & Freestyle',
  ],
  tagline: 'Life is a freestyle',
  heroLabel: 'The Voice of the Unheard',
  roles: ['LYRICIST', 'EMCEE', 'PERFORMER', 'REBEL'],
  shortBio:
    'Bangalore-based multilingual rapper, freestyler, and battle rap pioneer turning pain into poetry and silence into sound.',
  narrativeArc: [
    {
      act: '01 · ORIGIN',
      title: 'Cottonpet, 080',
      copy: 'Born and raised in the raw, unfiltered lanes of Cottonpet, Bangalore, Shubhankar Das carries the spirit of struggle in every verse. Growing up misunderstood, he shaped his own vision of truth through words and rhythm.',
    },
    {
      act: '02 · RESISTANCE',
      title: 'Mastery Over Rage',
      copy: "Rejection didn't break him—it fueled him. Instead of fighting with anger, he chose mastery, learning the languages he was shunned for until they became his sharpest weapon.",
    },
    {
      act: '03 · EVOLUTION',
      title: 'Mc Zombii to Loud Silence',
      copy: 'From Mc Zombii to Loud Silence: rage and rebellion evolved into reflection, wisdom, and precision—spanning multilingual cyphers, trap-metal, boom bap, and five-language live switches.',
    },
  ],
  languages: [
    { name: 'English', script: 'Global Flow', note: 'Multi-syllabic schemes & chopper cadences' },
    { name: 'Hindi', script: 'हिंदी', note: 'Storytelling, hook craft & pan-India cyphers' },
    { name: 'Kannada', script: 'ಕನ್ನಡ', note: '080 street vernacular & local battle circuits' },
    { name: 'Bengali', script: 'বাংলা', note: 'Heritage roots & poetic phrasing' },
    { name: 'Dakhni', script: 'دکنی', note: 'Bengaluru / Deccan street slang & rhythm' },
  ],
  audioPreview: {
    title: "Writer's Block",
    src: '/audio/writers-block.mp3',
    spotifyUrl: 'https://open.spotify.com/track/0pZ7P7swRSTuaFTmscDxcN?si=d79354287aab4249',
  },
  portraits: {
    primary: '/images/loud-silence.jpg',
    performance: '/images/silence.webp',
  },
  socials: [
    {
      label: 'Instagram',
      handle: '@thereal_loudsilence',
      url: 'https://www.instagram.com/thereal_loudsilence/',
    },
    {
      label: 'YouTube',
      handle: '@loudsilencebangalore',
      url: 'https://www.youtube.com/@loudsilencebangalore',
    },
    {
      label: 'Spotify',
      handle: 'Loud Silence',
      url: 'https://open.spotify.com/artist/7rpgKYrHf6PqwG0ancMOVl?si=mtLufC8NRk6gr2vtBx0_Vw',
    },
    {
      label: 'SoundCloud',
      handle: 'Loud Silence',
      url: 'https://on.soundcloud.com/bpyR8FtzB6Qa05LBDK',
    },
  ],
  contact: {
    email: 'hhaa.hehe.haha@gmail.com',
    upiId: 'loudsilencebangalore@oksbi',
    upiName: 'Loud Silence',
    location: 'Based in Bangalore, India. Available Worldwide.',
  },
};

export const SIGNATURE_MOMENTS: SignatureMoment[] = [
  {
    id: 'french-montana',
    code: '01',
    title: 'Opening for French Montana',
    subtitle: 'Royal Stag BoomBox Season 4 Finale — Gachibowli Indoor Stadium, Hyderabad',
    year: '2026',
    category: 'Arena Support',
    image: '/images/loud-silence.jpg',
    metric: 'India Debut Support',
    href: '/on-field',
  },
  {
    id: 'humming-tree',
    code: '02',
    title: 'The Humming Tree Return',
    subtitle: 'LURU Magazine Issue #5: The Music Edit Finale w/ CBP & Co',
    year: '2026',
    category: 'Headline Showcase',
    image: '/images/shows/luru-humming-tree.jpg',
    metric: '10-Year Homecoming',
    href: '/journal?item=humming-tree-luru-5',
  },
  {
    id: 'bbq1-league',
    code: '03',
    title: '#BBQ1 Battle League',
    subtitle: "Karnataka's first structured contact-free battle rap league at Kesari Studio",
    year: '2026',
    category: 'Battle League',
    image: '/images/shows/bbq1-loud-silence.webp',
    metric: 'NewsTrail Feature',
    href: '/journal?item=bbq1-battle-league',
  },
  {
    id: 'red-bull-spotlight',
    code: '04',
    title: 'Red Bull Spotlight Finalist',
    subtitle: 'Bengaluru Qualifier Winner & National Finalist + Red Bull BC One Guest',
    year: '2020–21',
    category: 'National Stage',
    image: '/images/silence.webp',
    metric: 'BLR Winner',
    href: '/on-field',
  },
  {
    id: 'tower-of-babel',
    code: '05',
    title: 'Tower of Babel 2.0',
    subtitle: '6 emcees across 5 languages uniting the 080 underground cypher movement',
    year: '2020',
    category: 'Cypher Manifesto',
    image: '/images/music/tower-of-babel-2.jpg',
    metric: '5 Languages',
    href: '/journal?item=tower-of-babel-2',
  },
];

export const CAREER_STATS: CareerStat[] = [
  { id: 'years', value: '12+', label: 'Years Active', detail: 'Est. 2014 in Cottonpet, Bengaluru' },
  { id: 'languages', value: '5', label: 'Languages Mastered', detail: 'English, Hindi, Kannada, Bengali, Dakhni' },
  { id: 'shows', value: '50+', label: 'Live Performances', detail: 'Arenas, festivals, clubs & cyphers' },
  { id: 'dossiers', value: '19', label: 'Verified Stage Dossiers', detail: 'Headlines, battle leagues, festivals & panels (2019–2026)' },
  { id: 'tour', value: '20K+', label: 'Tour Crowd Reach', detail: '3-year Royal Stag 5-city tour w/ Graffiti Crew' },
  { id: 'releases', value: '12+', label: 'Catalog Releases', detail: 'Singles, posse cuts & Rolling Stone features' },
];

export const TRACK_CATALOG: TrackRelease[] = [
  {
    id: 1,
    slug: 'show-me-to-the-world',
    title: 'Show me to the world',
    artists: 'Loud Silence × xzeus',
    recordType: 'Latest Single',
    releaseDate: 'Aug 14, 2026',
    year: '2026',
    duration: '3:43',
    cover: '/images/music/show-me-to-the-world.jpg',
    spineBg: '#1D2129',
    spineText: '#F4EAD2',
    spineAccent: '#E50914',
    spotifyUrl: 'https://open.spotify.com/track/6JcMNOVlspXKaoOaZwqfly',
    spotifyEmbedUrl:
      'https://open.spotify.com/embed/track/6JcMNOVlspXKaoOaZwqfly?utm_source=generator&theme=0',
    languages: 'English / Hindi',
    description:
      'Expansive production meeting arena-ready hooks and unapologetic ambition from the 080 underground to the global stage.',
  },
  {
    id: 2,
    slug: 'nadaan',
    title: 'Nadaan',
    artists: 'Loud Silence (Prod. Kyzer)',
    recordType: 'Lead Single',
    releaseDate: 'Sep 26, 2025',
    year: '2025',
    duration: '2:59',
    cover: '/images/music/nadaan.jpg',
    spineBg: '#D5CEC0',
    spineText: '#1A1A1A',
    spineAccent: '#8C4A32',
    spotifyUrl: 'https://open.spotify.com/track/3TuJFBlZHiJiLgRvXHp8Fy',
    spotifyEmbedUrl:
      'https://open.spotify.com/embed/track/3TuJFBlZHiJiLgRvXHp8Fy?utm_source=generator&theme=0',
    youtubeId: 'aPBeKIlocz8',
    languages: 'Hindi / Urdu',
    description:
      'Haunting melodic pockets paired with raw, confessional Hindi/Urdu lyricism exploring vulnerability and the cost of staying real.',
  },
  {
    id: 3,
    slug: 'overdose',
    title: 'Overdose',
    artists: 'Mc Blue × Loud Silence × Vrun',
    recordType: 'Collaboration',
    releaseDate: 'May 08, 2025',
    year: '2025',
    duration: '2:48',
    cover: '/images/music/overdose.jpg',
    spineBg: '#6F7A5B',
    spineText: '#F6F5EE',
    spineAccent: '#1F2618',
    spotifyUrl: 'https://open.spotify.com/track/69MQgftzAJr3MfBxmJcF1x',
    spotifyEmbedUrl:
      'https://open.spotify.com/embed/track/69MQgftzAJr3MfBxmJcF1x?utm_source=generator&theme=0',
    languages: 'Multilingual',
    description:
      'A high-adrenaline three-way linkup built on relentless 808s, rapid cadence switches, and nocturnal street energy.',
  },
  {
    id: 4,
    slug: 'ashwamedha',
    title: 'Ashwamedha',
    artists: 'Loud Silence × Demixx Beats × Gravity',
    recordType: 'Collaboration',
    releaseDate: 'Mar 15, 2025',
    year: '2025',
    duration: '2:47',
    cover: '/images/music/ashwamedha.jpg',
    spineBg: '#4A8E96',
    spineText: '#F4FBFC',
    spineAccent: '#D49B35',
    spotifyUrl: 'https://open.spotify.com/track/314THKofbpVnFr1NV7Y8mB',
    spotifyEmbedUrl:
      'https://open.spotify.com/embed/track/314THKofbpVnFr1NV7Y8mB?utm_source=generator&theme=0',
    languages: 'Hindi / English',
    description:
      'Named after the ancient Vedic ritual of unchallenged sovereignty—Loud Silence links with Demixx Beats and Gravity for a ferocious war cry.',
  },
  {
    id: 5,
    slug: 'writers-block',
    title: "Writer's Block",
    artists: 'Loud Silence × Demixx Beats',
    recordType: 'Lead Single',
    releaseDate: 'Feb 20, 2025',
    year: '2025',
    duration: '3:12',
    cover: '/images/music/writers-block.jpg',
    spineBg: '#A61B21',
    spineText: '#FAF7F2',
    spineAccent: '#111111',
    spotifyUrl: 'https://open.spotify.com/track/0pZ7P7swRSTuaFTmscDxcN',
    spotifyEmbedUrl:
      'https://open.spotify.com/embed/track/0pZ7P7swRSTuaFTmscDxcN?utm_source=generator&theme=0',
    youtubeId: '3fLtcFwUZEA',
    languages: 'English / Hindi',
    description:
      'Turning creative paralysis into a breathless clinic of multi-syllable schemes, internal rhymes, and double-time execution.',
  },
  {
    id: 6,
    slug: 'high-on-greatness',
    title: 'H O G (High On Greatness)',
    artists: 'Loud Silence',
    recordType: 'Lead Single',
    releaseDate: 'May 15, 2024',
    year: '2024',
    duration: '3:49',
    cover: '/images/music/high-on-greatness.jpg',
    spineBg: '#8E939E',
    spineText: '#111317',
    spineAccent: '#E50914',
    spotifyUrl: 'https://open.spotify.com/track/4scPbrFF0Wjrzb31iuPOP8',
    spotifyEmbedUrl:
      'https://open.spotify.com/embed/track/4scPbrFF0Wjrzb31iuPOP8?utm_source=generator&theme=0',
    languages: 'English / Hindi',
    description:
      'Unfiltered self-assertion tracing a decade of grinding in Bengaluru from Cottonpet lanes to national touring stages.',
  },
  {
    id: 7,
    slug: 'purple-papers',
    title: 'Purple Papers',
    artists: 'Raathee × J.K Jeevan × Loud Silence × Yaaru',
    recordType: 'Collaboration',
    releaseDate: 'Apr 19, 2024',
    year: '2024',
    duration: '3:39',
    cover: '/images/music/purple-papers.jpg',
    spineBg: '#5A3E85',
    spineText: '#F5EEFF',
    spineAccent: '#C4B5FD',
    spotifyUrl: 'https://open.spotify.com/track/2khGmQVj83x5gtxJyzgulZ',
    spotifyEmbedUrl:
      'https://open.spotify.com/embed/track/2khGmQVj83x5gtxJyzgulZ?utm_source=generator&theme=0',
    languages: 'Kannada / Tamil / English / Hindi',
    description:
      'A South Indian underground posse cut uniting four emcees across regional languages and smoky boom-bap textures.',
  },
  {
    id: 8,
    slug: 'hogey',
    title: 'Hogey',
    artists: 'A Spikey × Loud Silence × Hi-Polar',
    recordType: 'Collaboration',
    releaseDate: 'Aug 07, 2023',
    year: '2023',
    duration: '2:34',
    cover: '/images/music/hogey.jpg',
    spineBg: '#2D2021',
    spineText: '#EDE2E2',
    spineAccent: '#DC2626',
    spotifyUrl: 'https://open.spotify.com/track/1dpbtaXrFGTlXL2HVxAFWz',
    spotifyEmbedUrl:
      'https://open.spotify.com/embed/track/1dpbtaXrFGTlXL2HVxAFWz?utm_source=generator&theme=0',
    languages: 'Kannada / Dakhni / English',
    description:
      'Rooted in classic Bengaluru street slang, A Spikey, Loud Silence, and Hi-Polar trade razor-sharp verses over heavy bass.',
  },
  {
    id: 9,
    slug: 'hashtag',
    title: 'Hashtag',
    artists: 'Loud Silence × Pasha Bhai × Akx × Demixx',
    recordType: 'Collaboration',
    releaseDate: 'Jun 18, 2021',
    year: '2021',
    duration: '3:39',
    cover: '/images/music/hashtag.jpg',
    spineBg: '#996237',
    spineText: '#FDF6EC',
    spineAccent: '#2E1B0E',
    spotifyUrl: 'https://open.spotify.com/track/070V8GFCPWYjwee7ng61sm',
    spotifyEmbedUrl:
      'https://open.spotify.com/embed/track/070V8GFCPWYjwee7ng61sm?utm_source=generator&theme=0',
    youtubeId: 'Wl9u4nlmcmQ',
    languages: 'Dakhni / Hindi / Kannada / English',
    description:
      'An iconic 080 underground linkup bringing together Loud Silence, Dakhni pioneer Pasha Bhai, and Akx over Demixx Beats.',
  },
  {
    id: 10,
    slug: '7-sins',
    title: '7 Sins',
    artists: 'Loud Silence × King Sinister × Demixx × VAR!N',
    recordType: 'Collaboration',
    releaseDate: 'Mar 26, 2021',
    year: '2021',
    duration: '2:35',
    cover: '/images/music/7-sins.jpg',
    spineBg: '#7F1D1D',
    spineText: '#FEF2F2',
    spineAccent: '#FCA5A5',
    spotifyUrl: 'https://open.spotify.com/track/7nHWZR2apIXl7smr6P17tn',
    spotifyEmbedUrl:
      'https://open.spotify.com/embed/track/7nHWZR2apIXl7smr6P17tn?utm_source=generator&theme=0',
    languages: 'English / Hindi',
    description:
      'Dark, aggressive, and technically surgical—Loud Silence and King Sinister dissect human vices bar by bar.',
  },
  {
    id: 11,
    slug: 'night-show',
    title: 'Night Show',
    artists:
      'Loud Silence × Siyaahi × A-Gan × MC Headshot × The Rhyming Man × RSHN × Ankith Gupta × VAR!N',
    recordType: 'Cypher Anthem',
    releaseDate: 'Feb 05, 2021',
    year: '2021',
    duration: '5:24',
    cover: '/images/music/night-show.jpg',
    spineBg: '#365F85',
    spineText: '#F0F7FF',
    spineAccent: '#93C5FD',
    spotifyUrl: 'https://open.spotify.com/track/4HC4VCiUBvISrqRSLPF7DI',
    spotifyEmbedUrl:
      'https://open.spotify.com/embed/track/4HC4VCiUBvISrqRSLPF7DI?utm_source=generator&theme=0',
    languages: 'Pan-India Multilingual',
    description:
      'Featured in Rolling Stone India—a monumental 5-minute pan-Indian posse cut uniting eight emcees across state lines.',
  },
  {
    id: 12,
    slug: 'tower-of-babel-2',
    title: 'Tower Of Babel 2.0',
    artists: 'Pasha Bhai × A.V.P × Loud Silence × Luthor × King Sinister × Agaahi',
    recordType: 'Cypher Anthem',
    releaseDate: 'Jan 28, 2020',
    year: '2020',
    duration: '5:17',
    cover: '/images/music/tower-of-babel-2.jpg',
    spineBg: '#E3DDD1',
    spineText: '#1E1B16',
    spineAccent: '#A16207',
    spotifyUrl: 'https://open.spotify.com/track/4JVLJU2cPIHbv41vhHKkmB',
    spotifyEmbedUrl:
      'https://open.spotify.com/embed/track/4JVLJU2cPIHbv41vhHKkmB?utm_source=generator&theme=0',
    youtubeId: 'BrJ88zdqLfM',
    languages: 'Kannada / Dakhni / Tamil / Hindi / English',
    description:
      "The founding manifesto of Bengaluru's Tower of Babel cypher movement—six emcees across five languages on one mic.",
  },
];

export const SHOW_DOSSIERS: ShowDossier[] = [
  {
    id: 1,
    slug: 'project-defy-festival-of-defiance',
    dossierCode: 'LS-2026 · 01',
    title: 'Project DEFY — "Festival of Defiance" Panel',
    subtitle: "Panelist on 'How Rap Became an Alternate Career' at Project DEFY's 10th Anniversary.",
    location: 'Bangalore Creative Circus, BLR',
    date: 'Oct 2026',
    fullDate: 'Saturday, October 10, 2026',
    attendees: 'Panel: How Rap Became an Alternate Career',
    type: 'Panelist',
    image: '/images/loud-silence.jpg',
    highlight: 'Un-Conference Panelist w/ Smokey the Ghost',
  },
  {
    id: 2,
    slug: 'max-urban-wanandaf-rap-hunt',
    dossierCode: 'LS-2026 · 02',
    title: 'MAX URB_N × Wanandaf: The Rap Hunt',
    subtitle: 'Official @max_urban brand collaboration and judging duties in Koramangala.',
    location: 'Concept01, Koramangala, BLR',
    date: 'Sep 2026',
    fullDate: 'Sunday, September 27, 2026',
    attendees: 'Max_Urban Brand Deal & Judge',
    type: 'Judge',
    image: '/images/shows/max-urban-rap-hunt.webp',
    highlight: 'UN-MUTE Tour Brand Partner & Judge',
  },
  {
    id: 3,
    slug: 'the-humming-tree-luru-finale',
    dossierCode: 'LS-2026 · 03',
    title: 'The Humming Tree Return (LURU #5 Finale)',
    subtitle: 'Returning to Indiranagar after a decade for LURU Magazine Issue #5 finale.',
    location: 'The Humming Tree, Indiranagar, BLR',
    date: 'Sep 2026',
    fullDate: 'Sunday, September 20, 2026',
    attendees: 'LURU Magazine Feature & Headliner',
    type: 'Headline',
    image: '/images/shows/luru-humming-tree.jpg',
    highlight: 'LURU Issue #5 Finale Blowout w/ CBP & Co',
  },
  {
    id: 4,
    slug: 'opening-for-french-montana',
    dossierCode: 'LS-2026 · 04',
    title: 'Opening for French Montana',
    subtitle: 'Direct support for French Montana’s first full-length headline concert in India.',
    location: 'Royal Stag BoomBox, Hyderabad',
    date: 'Aug 2026',
    fullDate: 'Saturday, August 22, 2026',
    attendees: 'International Headline Support',
    type: 'Support',
    image: '/images/loud-silence.jpg',
    highlight: 'Gachibowli Indoor Stadium Support',
  },
  {
    id: 5,
    slug: 'bbq1-battle-league-karnataka',
    dossierCode: 'LS-2026 · 05',
    title: '#BBQ1 — First Battle League of Karnataka',
    subtitle: "Headlining Karnataka's first structured, contact-free live battle rap league.",
    location: 'Kesari Studio, Koramangala, BLR',
    date: 'Jul 2026',
    fullDate: 'Saturday, July 4, 2026',
    attendees: 'Wanandaf Battle Rap & Live Showcase',
    type: 'Battle League',
    image: '/images/shows/bbq1-loud-silence.webp',
    highlight: 'Featured in NewsTrail India',
  },
  {
    id: 6,
    slug: 'hip-hop-rap-battle-judge',
    dossierCode: 'LS-2026 · 06',
    title: 'Hip-Hop & Rap Battle Competitions',
    subtitle: 'Official judging panel across two live Bengaluru rap and hip-hop competitions.',
    location: 'Bangalore, IN',
    date: '2025–26',
    fullDate: '2025 – 2026 Season',
    attendees: 'Official Judge (2 Competitions)',
    type: 'Judge',
    image: '/images/shows/wanandaf-cypher-3.webp',
    highlight: '2 Major Judging Panels',
  },
  {
    id: 7,
    slug: 'royal-stag-live-it-large-tour',
    dossierCode: 'LS-2024 · 07',
    title: 'Royal Stag "Live It Large" Tour',
    subtitle: 'Three consecutive years touring five Indian cities alongside Graffiti Crew.',
    location: '5 Cities, India',
    date: '2021–24',
    fullDate: '2021 – 2024 (3 Consecutive Annual Tours)',
    attendees: '20,000+ (w/ Graffiti Crew)',
    type: 'Support',
    image: '/images/silence.webp',
    highlight: '5 Cities × 3 Consecutive Years',
  },
  {
    id: 8,
    slug: 'opening-for-seedhe-maut',
    dossierCode: 'LS-2023 · 08',
    title: 'Opening for Seedhe Maut',
    subtitle: 'Sold-out direct support at Gylt and Fandom in Bengaluru.',
    location: 'Gylt & Fandom, BLR',
    date: '2023',
    fullDate: '2023 Bengaluru Tour Dates',
    attendees: 'Sold Out (3,500+)',
    type: 'Support',
    image: '/images/silence.webp',
    highlight: '3,500+ Sold Out Rooms',
  },
  {
    id: 9,
    slug: 'serendipity-arts-festival',
    dossierCode: 'LS-2022 · 09',
    title: 'Serendipity Arts Festival',
    subtitle: 'Featured live hip-hop performance in Panaji, Goa.',
    location: 'Panaji, Goa',
    date: '2022',
    fullDate: 'December 2022 Edition',
    attendees: 'Featured Live Act',
    type: 'Festival',
    image: '/images/loud-silence.jpg',
    highlight: 'Multi-Disciplinary Arts Festival',
  },
  {
    id: 10,
    slug: 'goa-hip-hop-festival',
    dossierCode: 'LS-2022 · 10',
    title: 'Goa Hip-Hop Festival',
    subtitle: 'Main stage performance before 5,000+ hip-hop fans.',
    location: 'Goa, IN',
    date: '2022',
    fullDate: '2022 Festival Edition',
    attendees: '5,000+',
    type: 'Festival',
    image: '/images/silence.webp',
    highlight: '5,000+ Main Stage Crowd',
  },
  {
    id: 11,
    slug: 'red-bull-bc-one-india',
    dossierCode: 'LS-2021 · 11',
    title: 'Red Bull BC One India Cypher',
    subtitle: 'Special guest performer at the national breaking championship.',
    location: 'India',
    date: '2021',
    fullDate: '2021 National Cypher Edition',
    attendees: 'Special Guest Performer',
    type: 'Festival',
    image: '/images/loud-silence.jpg',
    highlight: 'Red Bull National Cypher Stage',
  },
  {
    id: 12,
    slug: 'oho-scene-change-raftaar',
    dossierCode: 'LS-2021 · 12',
    title: 'Oho Scene Change (Hosted by Raftaar)',
    subtitle: 'National finalist & Runner-Up in Raftaar’s rap competition.',
    location: 'Online / Mumbai',
    date: '2021',
    fullDate: '2021 Grand Finale',
    attendees: 'Runner Up',
    type: 'Finalist',
    image: '/images/loud-silence.jpg',
    highlight: 'Runner-Up — National Finale',
  },
  {
    id: 13,
    slug: 'tower-of-babel-wanandaf-cyphers',
    dossierCode: 'LS-2021 · 13',
    title: 'Tower of Babel & Wanandaf Street Cyphers',
    subtitle: 'Organizer and featured emcee at MG Road Metro & Bengaluru street cyphers.',
    location: 'MG Road Metro & Across BLR',
    date: '2019–21',
    fullDate: '2019 – 2021 Foundational Cypher Series',
    attendees: 'Organizer & Featured Emcee',
    type: 'Headline',
    image: '/images/shows/wanandaf-court.webp',
    highlight: 'Foundational 080 Street Cyphers',
  },
  {
    id: 14,
    slug: 'meter-down-vol-one',
    dossierCode: 'LS-2021 · 14',
    title: 'Meter Down — Vol. One (by Wanandaf)',
    subtitle: 'Co-headliner at Indiranagar Social for Wanandaf’s flagship club showcase.',
    location: 'Indiranagar Social, BLR',
    date: 'Jan 2021',
    fullDate: 'Sunday, January 17, 2021 • 7:30 PM',
    attendees: 'Co-Headliner',
    type: 'Headline',
    image: '/images/shows/meter-down-vol1.jpg',
    highlight: 'Indiranagar Social Co-Headliner',
  },
  {
    id: 15,
    slug: 'red-bull-spotlight-finale',
    dossierCode: 'LS-2020 · 15',
    title: 'Red Bull Spotlight Finale',
    subtitle: 'Bangalore Qualifier Winner & National Finalist.',
    location: 'Bangalore / Mumbai, IN',
    date: '2020',
    fullDate: '2019 Qualifiers – 2020 National Finale',
    attendees: 'BLR Winner & National Finalist',
    type: 'Finalist',
    image: '/images/silence.webp',
    highlight: 'Red Bull Spotlight BLR Champion',
  },
  {
    id: 16,
    slug: 'umbrella-project-indian-rap-league',
    dossierCode: 'LS-2020 · 16',
    title: 'The Umbrella Project & Indian Rap League',
    subtitle: 'Co-founder and host building grassroots battle and cypher infrastructure.',
    location: 'Bangalore / Pan-India',
    date: '2019–Present',
    fullDate: '2019 – Present (Community Initiative)',
    attendees: 'Co-Founder & Host',
    type: 'Battle League',
    image: '/images/shows/wanandaf-cypher-1.webp',
    highlight: 'Co-Founder & Host',
  },
  {
    id: 17,
    slug: 'opening-for-ayushmann-khurrana',
    dossierCode: 'LS-2019 · 17',
    title: 'Opening for Ayushmann Khurrana',
    subtitle: 'Main stage opening act at Sunday Soul Sante.',
    location: 'Sunday Soul Sante, BLR',
    date: '2019',
    fullDate: '2019 Edition — Sunday Soul Sante',
    attendees: '10,000+',
    type: 'Support',
    image: '/images/silence.webp',
    highlight: '10,000+ Attendees',
  },
  {
    id: 18,
    slug: 'opening-for-divine-gully-gang',
    dossierCode: 'LS-2019 · 18',
    title: 'Opening for Divine (Gully Gang)',
    subtitle: 'Direct support at UB City Amphitheatre.',
    location: 'UB City, BLR',
    date: '2019',
    fullDate: '2019 UB City Concert, Bengaluru',
    attendees: '8,000+',
    type: 'Support',
    image: '/images/silence.webp',
    highlight: '8,000+ Attendees',
  },
  {
    id: 19,
    slug: 'opening-for-chris-gayle',
    dossierCode: 'LS-2019 · 19',
    title: 'Opening for Chris Gayle',
    subtitle: 'Special event live performance in Whitefield.',
    location: 'Virginia Mall, BLR',
    date: '2019',
    fullDate: '2019 Special Event — Whitefield, Bengaluru',
    attendees: '5,000+',
    type: 'Support',
    image: '/images/silence.webp',
    highlight: '5,000+ Attendees',
  },
];

export const PRESS_RECORDS: PressRecord[] = [
  {
    id: 'luru-5',
    title: 'Issue N°05: The Music Edit — The Humming Tree Finale',
    outlet: 'LURU Magazine (Joshua Muyiwa)',
    year: '2026',
    summary:
      'Profiled in LURU Magazine’s metallic-cover print anthology and headlined the 7-venue festival finale alongside CBP & Co, Smokey the Ghost, and Pasha Bhai.',
    url: 'https://newsletter.lurumagazine.com/archive/brings-party-humming-tree',
  },
  {
    id: 'newstrail-bbq1',
    title: "BBQ1: Bengaluru's underground battle rap revival",
    outlet: 'NewsTrail India',
    year: '2026',
    summary:
      'Featured interview tracing Bengaluru battle rap from early text battles on Orkut and Facebook to Karnataka’s first live contact-free battle league.',
    url: 'https://newstrailindia.com/inner.php?id=30366',
  },
  {
    id: 'rolling-stone-night-show',
    title: 'Night Show — Pan-India Posse Cut Feature',
    outlet: 'Rolling Stone India',
    year: '2021',
    summary:
      'Spotlighted the 5-minute, 8-emcee multilingual cypher uniting artists across Indian states.',
  },
  {
    id: 'red-bull-deccan',
    title: 'Red Bull Spotlight & Multilingual Craft',
    outlet: 'Red Bull India & Deccan Chronicle',
    year: '2020',
    summary:
      'Covered Loud Silence’s Bengaluru Red Bull Spotlight victory, national finals run, and five-language versatility across Indian hip-hop.',
  },
  {
    id: 'guinness-7500',
    title: 'Guinness World Record Participant — Track "7500"',
    outlet: 'Guinness World Records / iTunes Top 100',
    year: '2020',
    summary: 'Participated in the Guinness World Record track "7500" and charted on iTunes Top 100.',
  },
];

export const DISCOGRAPHY = {
  tracks: TRACK_CATALOG,
  shows: SHOW_DOSSIERS,
  press: PRESS_RECORDS,
};

export const VIDEO_VAULT: VideoVaultItem[] = [
  {
    id: 'v1',
    youtubeId: 'aPBeKIlocz8',
    title: 'Nadaan (Official Music Video)',
    subtitle: 'Raw emotion and nocturnal street cinematography.',
    credits: 'Loud Silence • Prod. Kyzer',
    year: '2025',
    tag: 'Official Video',
    thumbnail: '/images/music/nadaan.jpg',
  },
  {
    id: 'v2',
    youtubeId: '3fLtcFwUZEA',
    title: "Writer's Block",
    subtitle: 'High-density lyrical performance dissecting creative obsession.',
    credits: 'Loud Silence • Prod. Demixx Beats',
    year: '2025',
    tag: 'Lyrical Visual',
    thumbnail: '/images/music/writers-block.jpg',
  },
  {
    id: 'v3',
    youtubeId: 'FRQ_lWCvuI8',
    title: 'Wide Awake',
    subtitle: 'Late-night introspection and rapid-fire pocket control.',
    credits: 'Loud Silence • Prod. ARVMBEATS',
    year: '2025',
    tag: 'Studio Visual',
    thumbnail: '/images/loud-silence.jpg',
  },
  {
    id: 'v4',
    youtubeId: 'Bg6a9lE9S-E',
    title: 'Besharam',
    subtitle: 'Unfiltered Hindi/Urdu aggression over heavy percussion.',
    credits: 'Loud Silence • Prod. Kyzer',
    year: '2025',
    tag: 'Single Visual',
    thumbnail: '/images/silence.webp',
  },
  {
    id: 'v5',
    youtubeId: 'BlyNTRUBA1s',
    title: 'Kaun?',
    subtitle: 'Underground statement questioning industry gatekeepers.',
    credits: 'Loud Silence • Prod. Wander',
    year: '2024',
    tag: 'Official Video',
    thumbnail: '/images/music/high-on-greatness.jpg',
  },
  {
    id: 'v6',
    youtubeId: 'B_SbbRWyR8M',
    title: 'Nagavalli ft. A-Spikey',
    subtitle: 'South Indian folklore meets trap-metal intensity.',
    credits: 'Loud Silence ft. A-Spikey',
    year: '2024',
    tag: 'Collab Video',
    thumbnail: '/images/music/hogey.jpg',
  },
  {
    id: 'v7',
    youtubeId: 'Wl9u4nlmcmQ',
    title: '#Hashtag — Pasha Bhai × Loud Silence × Akx',
    subtitle: 'Classic 080 street linkup across Dakhni, Hindi, and English.',
    credits: 'Prod. Demixx Beats',
    year: '2021',
    tag: '080 Classic',
    thumbnail: '/images/music/hashtag.jpg',
  },
  {
    id: 'v8',
    youtubeId: 'BrJ88zdqLfM',
    title: 'Tower of Babel 2.0 | Bangalore Cypher',
    subtitle: 'The landmark multilingual cypher that united Bengaluru hip-hop.',
    credits: '6 Emcees • 5 Languages',
    year: '2020',
    tag: 'Cypher Archive',
    thumbnail: '/images/music/tower-of-babel-2.jpg',
  },
];

export const OFF_FIELD_PILLARS: OffFieldPillar[] = [
  {
    id: 'fashion-streetwear',
    number: '01',
    title: 'Streetwear & 080 Aesthetics',
    subtitle: 'MAX URB_N Campaign & Cottonpet Grit',
    description:
      'Blending Bengaluru street culture with monochrome brutalist tailoring—culminating in the official @max_urban UN-MUTE Rap Hunt campaign and capsule visuals.',
    image: '/images/shows/max-urban-rap-hunt.webp',
    tags: ['MAX URB_N', 'Streetwear', 'Editorial'],
  },
  {
    id: 'community-cyphers',
    number: '02',
    title: 'Cyphers & Battle Leagues',
    subtitle: 'Wanandaf, #BBQ1 & The Umbrella Project',
    description:
      'Building the physical infrastructure of South Indian hip-hop—from MG Road Metro street cyphers to Karnataka’s first structured acapella battle league (#BBQ1) and judging panels.',
    image: '/images/shows/wanandaf-court.webp',
    tags: ['Wanandaf', '#BBQ1', 'Indian Rap League'],
  },
  {
    id: 'talks-mentorship',
    number: '03',
    title: 'Talks, Panels & Mentorship',
    subtitle: 'Project DEFY "Festival of Defiance"',
    description:
      'Advocating for rap as a sustainable, self-directed career—speaking on panels at Bangalore Creative Circus and mentoring emerging multilingual emcees across Bengaluru.',
    image: '/images/shows/wanandaf-cypher-3.webp',
    tags: ['Project DEFY', 'Mentorship', 'Workshops'],
  },
  {
    id: 'digital-video-vault',
    number: '04',
    title: 'Visuals & Digital Reach',
    subtitle: '8 Flagship Music Videos & Cypher Films',
    description:
      'Nocturnal street cinematography, lyrical performance films, and pan-India cypher visuals across @loudsilencebangalore and @thereal_loudsilence.',
    image: '/images/shows/luru-issue-05-cover.png',
    tags: ['YouTube', 'Instagram Reels', 'Spotify'],
  },
];

export const COLLABORATORS: {
  cases: CollaboratorCase[];
  sponsorshipTiers: SponsorshipTier[];
  albumSupport: {
    upiId: string;
    upiName: string;
    presetAmounts: number[];
    mysteryPerks: { id: string; title: string; tags: string[]; description: string }[];
  };
} = {
  cases: [
    {
      id: 'max-urban',
      code: '01',
      name: 'MAX URB_N (@max_urban)',
      category: 'Brand',
      year: '2026',
      role: 'Official Brand Collaboration & Rap Hunt Judge',
      summary:
        'Fronted the Bengaluru leg of MAX URB_N’s nationwide UN-MUTE: The Rap Hunt campaign alongside Wanandaf and Clan Bokka Phod at Concept01, Koramangala.',
      image: '/images/shows/wanandaf-cypher-1.webp',
    },
    {
      id: 'royal-stag',
      code: '02',
      name: 'Royal Stag (Live It Large & BoomBox)',
      category: 'Festival / Tour',
      year: '2021–2026',
      role: '5-City Touring Act & French Montana Support',
      summary:
        'Three consecutive annual 5-city national tours (20,000+ fans w/ Graffiti Crew) culminating in opening the Season 4 BoomBox Finale for French Montana in Hyderabad.',
      image: '/images/silence.webp',
    },
    {
      id: 'red-bull',
      code: '03',
      name: 'Red Bull (Spotlight & BC One)',
      category: 'Festival / Tour',
      year: '2020–2021',
      role: 'Bengaluru Winner, National Finalist & BC One Guest',
      summary:
        'Won the Bengaluru qualifiers for Red Bull Spotlight, advanced to the national finals, and returned as a special guest performer for Red Bull BC One India Cypher.',
      image: '/images/loud-silence.jpg',
    },
    {
      id: 'luru-magazine',
      code: '04',
      name: 'LURU Magazine & The Humming Tree',
      category: 'Media',
      year: '2026',
      role: 'Issue #5 Print Feature & Finale Headliner',
      summary:
        'Featured in LURU Magazine’s metallic-cover Issue N°05: The Music Edit and headlined the 7-venue launch finale at the reopened Humming Tree.',
      image: '/images/shows/luru-magazine.jpg',
    },
    {
      id: 'wanandaf-cbp',
      code: '05',
      name: 'Wanandaf × Clan Bokka Phod (CBP)',
      category: 'Collective',
      year: '2020–2026',
      role: 'Headliner, Cypher Architect & Battle League Catalyst',
      summary:
        'Co-built Bengaluru’s premier underground ecosystem—from Meter Down Vol. 1 at Indiranagar Social to Karnataka’s first battle league #BBQ1.',
      image: '/images/shows/wanandaf-cypher-3.webp',
    },
    {
      id: 'demixx-kyzer',
      code: '06',
      name: 'Demixx Beats, Kyzer & xzeus',
      category: 'Collective',
      year: '2020–2026',
      role: 'Core Sonic & Production Collaborators',
      summary:
        'Architects behind flagship records including Show me to the world, Nadaan, Ashwamedha, Writer’s Block, #Hashtag, and 7 Sins.',
      image: '/images/music/ashwamedha.jpg',
    },
  ],
  sponsorshipTiers: [
    {
      id: 'tier-1',
      name: 'Live Stage Activation',
      budget: '₹50k – ₹1L',
      alignment: 'Single Show / Digital Feature',
      note: 'Co-branded club night, cypher takeover, or targeted digital reel integration.',
      deliverables: ['Stage & flyer branding', 'On-mic shoutout & backstage reel', 'VIP guestlist allocation'],
    },
    {
      id: 'tier-2',
      name: 'Multi-Show Spotlight',
      budget: '₹1L – ₹2L',
      alignment: '2026 Live Stage Run',
      note: 'Multi-city or multi-show spotlight paired with release integration.',
      deliverables: ['3+ live showcases', 'Co-branded wardrobe / product placement', 'Dedicated IG & YouTube campaign'],
    },
    {
      id: 'tier-3',
      name: 'Visual & Campaign Co-Presenter',
      budget: '₹2L – ₹5L',
      alignment: 'Music & Video Rollout',
      note: 'Full studio single + cinematic music video rollout co-presentation.',
      deliverables: ['Music video executive credit', 'End-card & press release integration', 'Custom merch capsule option'],
    },
    {
      id: 'tier-4',
      name: 'Headline Title Partner',
      budget: '₹5L+',
      alignment: 'Season-Long Patron',
      note: 'Full 2026 live slate, touring crew integration, and flagship cultural appearances.',
      deliverables: ['Title billing across 2026 slate', 'Full capsule & tour integration', 'Custom creative direction'],
    },
  ],
  albumSupport: {
    upiId: 'loudsilencebangalore@oksbi',
    upiName: 'Loud Silence',
    presetAmounts: [100, 250, 500, 1000, 2500],
    mysteryPerks: [
      {
        id: '01',
        title: 'Vault-Only Song Cut',
        tags: ['Never On Streaming', 'Studio Prototype', 'Vault Exclusive'],
        description:
          'An alternate version or raw studio prototype of the song that will NEVER see Spotify, Apple Music, or any streaming platform.',
      },
      {
        id: '02',
        title: 'Show Guestlist Pass',
        tags: ['Bengaluru', 'Limited Seats', 'Door Entry'],
        description:
          'Door spots when the next live show guestlist opens, or priority access for upcoming shows.',
      },
      {
        id: '03',
        title: 'Surprise Studio Drop',
        tags: ['Album Credits', 'Stems', 'Listening Pass'],
        description:
          'Curated vault drops—official album credits, acapella stems, or early pre-release listening access.',
      },
    ],
  },
};

export const JOURNAL_ITEMS: JournalItem[] = [
  {
    slug: 'humming-tree-luru-5',
    code: 'JRN 01',
    title: 'The Humming Tree Return — LURU Issue #5 Finale',
    category: 'Live',
    year: '2026',
    location: 'Indiranagar, Bengaluru',
    image: '/images/shows/luru-humming-tree.jpg',
    excerpt: 'Returning to Bengaluru’s hallowed indie room after a decade for LURU Magazine’s Issue #5 blowout.',
    body: 'After closing in 2019 and reopening in 2026 as a 12,000 sq. ft. room on 100 Feet Road, The Humming Tree hosted the finale of LURU Magazine’s 7-venue launch festival for Issue N°05: The Music Edit. Loud Silence stormed the stage alongside CBP & Co, Smokey the Ghost, Pasha Bhai, and Kali.',
    tags: ['LURU Magazine', 'The Humming Tree', 'CBP & Co'],
    externalUrl: 'https://newsletter.lurumagazine.com/archive/brings-party-humming-tree',
  },
  {
    slug: 'bbq1-battle-league',
    code: 'JRN 02',
    title: '#BBQ1 — First Battle League of Karnataka',
    category: 'Press',
    year: '2026',
    location: 'Kesari Studio, Koramangala',
    image: '/images/shows/bbq1-newstrail.jpg',
    excerpt: 'Contact-free lyrical combat sport: dead silence during rounds, standing room only, covered by NewsTrail India.',
    body: 'On July 4, 2026, Wanandaf and Clan Bokka Phod locked down Kesari Studio in Koramangala for Karnataka’s first structured live battle rap league. Featured in NewsTrail India, Loud Silence traced the city’s evolution from Orkut/Facebook text battles to disciplined acapella warfare.',
    tags: ['Battle Rap', 'NewsTrail India', 'Wanandaf'],
    externalUrl: 'https://newstrailindia.com/inner.php?id=30366',
  },
  {
    slug: 'max-urban-rap-hunt',
    code: 'JRN 03',
    title: 'MAX URB_N × Wanandaf: The Rap Hunt',
    category: 'Live',
    year: '2026',
    location: 'Concept01, Koramangala',
    image: '/images/shows/max-urban-rap-hunt.webp',
    excerpt: 'Official @max_urban UN-MUTE campaign collaboration and judging panel for Bengaluru’s next wave.',
    body: 'Streetwear label MAX URB_N partnered with Wanandaf and Clan Bokka Phod for the UN-MUTE Rap Hunt at Concept01. Loud Silence served on the judging panel evaluating breath control, cadence, crowd command, and lyrical originality.',
    tags: ['MAX URB_N', 'Judge', 'Koramangala'],
    externalUrl: 'https://urbanaut.app/spot/maxurbanxwanandafraphunt',
  },
  {
    slug: 'nadaan-visual',
    code: 'JRN 04',
    title: 'Nadaan (Official Music Video)',
    category: 'Visual',
    year: '2025',
    location: 'Bengaluru, 080',
    image: '/images/music/nadaan.jpg',
    excerpt: 'Nocturnal street cinematography and confessional Hindi/Urdu lyricism produced by Kyzer.',
    body: 'A departure from pure battle aggression into melodic vulnerability, Nadaan pairs haunting production by Kyzer with raw late-night visuals exploring the cost of staying authentic.',
    tags: ['Music Video', 'Prod. Kyzer', 'Hindi / Urdu'],
    externalUrl: 'https://www.youtube.com/watch?v=aPBeKIlocz8',
  },
  {
    slug: 'ashwamedha-sovereignty',
    code: 'JRN 05',
    title: 'Ashwamedha — Loud Silence × Demixx Beats × Gravity',
    category: 'Music',
    year: '2025',
    location: 'Bengaluru / Mumbai',
    image: '/images/music/ashwamedha.jpg',
    excerpt: 'Named after the ancient Vedic ritual of unchallenged sovereignty—a ferocious war cry with Gravity.',
    body: 'Built with longtime producer Demixx Beats and Mumbai heavyweight Gravity, Ashwamedha fuses mythological scale with relentless 808 percussion and double-time precision.',
    tags: ['Gravity', 'Demixx Beats', 'Single'],
    externalUrl: 'https://open.spotify.com/track/314THKofbpVnFr1NV7Y8mB',
  },
  {
    slug: 'writers-block-clinic',
    code: 'JRN 06',
    title: "Writer's Block — Technical Clinic",
    category: 'Music',
    year: '2025',
    location: 'Bengaluru, 080',
    image: '/images/music/writers-block.jpg',
    excerpt: 'Turning creative paralysis into a breathless clinic of multi-syllable schemes and internal rhymes.',
    body: "Produced by Demixx Beats, Writer's Block showcases the razor-sharp technical pen, multi-syllable schemes, and cadence control that earned Loud Silence national finals appearances.",
    tags: ['Lyrical Craft', 'Demixx Beats', 'Audio Preview'],
    externalUrl: 'https://open.spotify.com/track/0pZ7P7swRSTuaFTmscDxcN',
  },
  {
    slug: 'tower-of-babel-2',
    code: 'JRN 07',
    title: 'Tower of Babel 2.0 — 5 Languages, 1 Mic',
    category: 'Cypher',
    year: '2020',
    location: 'MG Road Metro / Bengaluru',
    image: '/images/music/tower-of-babel-2.jpg',
    excerpt: 'The founding cypher anthem uniting six Bengaluru emcees across Kannada, Dakhni, Tamil, Hindi, and English.',
    body: 'Featuring Pasha Bhai, A.V.P, Loud Silence, Luthor, King Sinister, and Agaahi, Tower of Babel 2.0 became the blueprint for Bengaluru’s multilingual underground identity.',
    tags: ['Cypher', '5 Languages', '080 History'],
    externalUrl: 'https://www.youtube.com/watch?v=BrJ88zdqLfM',
  },
  {
    slug: 'meter-down-vol-1',
    code: 'JRN 08',
    title: 'Meter Down — Vol. One at Indiranagar Social',
    category: 'Live',
    year: '2021',
    location: 'Indiranagar Social, BLR',
    image: '/images/shows/meter-down-vol1.jpg',
    excerpt: 'Co-headlining Wanandaf’s landmark club showcase at Indiranagar Social.',
    body: 'One of the defining post-lockdown rooms for Bengaluru underground hip-hop, packing Indiranagar Social with local emcees, producers, and cypher regulars.',
    tags: ['Wanandaf', 'Indiranagar Social', 'Co-Headliner'],
  },
];

export const INQUIRY_CHANNELS: InquiryChannel[] = [
  {
    id: 'booking',
    code: '01',
    title: 'Live Bookings & Appearances',
    subtitle: 'Concerts, Festivals, Tours & Speaking Panels',
    description:
      'Book Loud Silence for headline club sets, university/music festivals, brand tours, or hip-hop workshops and panels worldwide.',
    ctaLabel: 'Send Booking Request',
    email: 'hhaa.hehe.haha@gmail.com',
    responseSla: '24–48 hrs',
    options: ['Concert / Festival', 'Private Event', 'Club Show', 'Corporate', 'Workshop / Panel'],
  },
  {
    id: 'demo',
    code: '02',
    title: 'Features, Beats & Demos',
    subtitle: 'Producers, Vocalists & Underground Collaborations',
    description:
      'Submit beats, demo links (SoundCloud, Google Drive, Dropbox), or feature requests for upcoming 2026 studio sessions.',
    ctaLabel: 'Submit Demo / Collab',
    email: 'hhaa.hehe.haha@gmail.com',
    responseSla: 'Weekly Lab Review',
    options: ['Beat Pack', 'Feature Verse', 'Co-Writing', 'Cypher / Visual'],
  },
  {
    id: 'sponsor',
    code: '03',
    title: 'Brand Partnerships & Album Support',
    subtitle: 'Sponsorships, Apparel Capsules & Direct Fan Vault',
    description:
      'Align your brand with Loud Silence’s 2026 live slate and visual rollouts, or back the upcoming album directly via UPI.',
    ctaLabel: 'Open Sponsor / Support Flow',
    email: 'hhaa.hehe.haha@gmail.com',
    responseSla: 'Direct Management',
    options: ['2026 Live Stage Run', 'Music & Video Rollout', 'Apparel Capsule', 'Direct UPI Vault'],
  },
];
