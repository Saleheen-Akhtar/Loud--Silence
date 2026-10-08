export type ShowType =
  | "Headline"
  | "Support"
  | "Festival"
  | "Finalist"
  | "Judge"
  | "Panelist"
  | "Battle League";

export interface ShowMedia {
  type: "image" | "placeholder";
  src?: string;
  caption: string;
  tag: string;
}

export interface ShowSource {
  label: string;
  publication: string;
  url: string;
  snippet?: string;
}

export interface ShowDossier {
  id: number;
  slug: string;
  dossierCode: string;
  title: string;
  subtitle: string;
  location: string;
  venueDetail: string;
  date: string;
  fullDate: string;
  attendees: string;
  type: ShowType;
  pullQuote: {
    text: string;
    attribution: string;
  };
  story: string[];
  lineup: string[];
  highlights: {
    label: string;
    value: string;
  }[];
  media: ShowMedia[];
  sources: ShowSource[];
}

export const showsData: ShowDossier[] = [
  {
    id: 1,
    slug: "project-defy-festival-of-defiance",
    dossierCode: "LS-2026 // 01",
    title: "Project DEFY — \"Festival of Defiance\" Panel",
    subtitle: "Speaking on 'How Rap Became an Alternate Career' at Project DEFY's 10th Anniversary Un-Conference.",
    location: "Bangalore Creative Circus, BLR",
    venueDetail: "12/2, Yeshwanthpur Industrial Suburb, Bengaluru",
    date: "Oct 2026",
    fullDate: "Saturday, October 10, 2026",
    attendees: "Panel: How Rap Became an Alternate Career",
    type: "Panelist",
    pullQuote: {
      text: "Leave your title and business card at the door. A gathering of misfits, experimenters, and builders who chose to carve their own path instead of following a template.",
      attribution: "Festival of Defiance — Project DEFY 10th Anniversary Manifesto"
    },
    story: [
      "Hosted at the Bangalore Creative Circus in Yeshwanthpur to mark ten years of Project DEFY (co-founded by Bengaluru hip-hop pioneer Sumukh Mysore / Smokey the Ghost), the 'Festival of Defiance' was built as an anti-conference for people who rejected conventional career pipelines.",
      "Invited onto the Saturday panel 'How Rap Became an Alternate Career', Shubhankar Das (Loud Silence) unpacks more than a decade of surviving and thriving as an independent multilingual emcee in Bengaluru—from spitting 750-word-per-minute chopper verses in underground cyphers to headlining rooms, landing brand partnerships, and building community leagues.",
      "Coming from the lanes of Cottonpet where rap was never handed out as a viable blueprint, his session bridges street-level hustle with self-directed learning—showing younger writers, producers, and independent artists how lyricism, community organizing, and linguistic versatility can sustain a real life in music."
    ],
    lineup: [
      "Loud Silence (Panelist)",
      "Project DEFY",
      "Smokey the Ghost (Sumukh Mysore)",
      "Bangalore Creative Circus"
    ],
    highlights: [
      { label: "Session Topic", value: "How Rap Became an Alternate Career" },
      { label: "Format", value: "10th Anniversary Un-Conference Panel" },
      { label: "Venue", value: "Bangalore Creative Circus, Yeshwanthpur" },
      { label: "Year / Era", value: "October 10, 2026" }
    ],
    media: [
      {
        type: "image",
        src: "/Loud_silence.jpg",
        caption: "Shubhankar Das (Loud Silence) — Featured speaker on independent hip-hop careers at Project DEFY's Festival of Defiance.",
        tag: "SPEAKER PORTRAIT"
      },
      {
        type: "image",
        src: "/shows/wanandaf-court.webp",
        caption: "From street courts and public cyphers to cultural panels—building an alternate career path through Bengaluru hip-hop.",
        tag: "SCENE ARCHIVE"
      }
    ],
    sources: [
      {
        label: "Project DEFY Official Portal",
        publication: "Project DEFY",
        url: "https://projectdefy.org/",
        snippet: "10th Anniversary 'Festival of Defiance' un-conference celebrating alternative learning and career paths at Bangalore Creative Circus."
      },
      {
        label: "Bengaluru Event Listing",
        publication: "Accessly Bengaluru",
        url: "https://www.accessly.co.in/explore/bengaluru",
        snippet: "Festival of Defiance — Saturday, October 10, 2026 at Bangalore Creative Circus."
      }
    ]
  },
  {
    id: 2,
    slug: "max-urban-wanandaf-rap-hunt",
    dossierCode: "LS-2026 // 02",
    title: "MAX URB_N × Wanandaf: The Rap Hunt",
    subtitle: "Official @max_urban brand collaboration and judging duties for Bengaluru's underground rap accelerator.",
    location: "Concept01, Koramangala, Bangalore",
    venueDetail: "2nd Main Rd, S.T. Bed, 1st Block Koramangala, Bengaluru",
    date: "Sep 2026",
    fullDate: "Sunday, September 27, 2026",
    attendees: "Max_Urban Brand Deal & Judge",
    type: "Judge",
    pullQuote: {
      text: "Not on the stage? You're still in the Cypher. Bengaluru, the mic is open—an evening built around raw rap, live energy, SPOTOUT, and the city's hip-hop community.",
      attribution: "MAX URB_N × Wanandaf — The Rap Hunt Official Dispatch"
    },
    story: [
      "When youth streetwear label MAX URB_N (@max_urban) brought its nationwide 'UN-MUTE: The Rap Hunt & Rap Tour' campaign to Bengaluru, they tapped into the city's real underground backbone—partnering with Wanandaf and Clan Bokka Phod rather than running a sterile corporate talent show.",
      "Following their earlier MAX URB_N × Wanandaf Cypher collaboration, the September 27, 2026 showdown at Concept01 in Koramangala turned the room into an open-mic proving ground featuring live cyphers, SPOTOUT rounds, and showcase sets to crown local opening acts for the main tour stage at Phoenix Marketcity.",
      "Stepping in both through an official brand collaboration with MAX URB_N and as a competition judge, Loud Silence brought over a decade of battle and stage experience to the judging table—evaluating hungry new Bengaluru emcees on breath control, cadence, crowd command, and lyrical originality."
    ],
    lineup: [
      "Loud Silence (Brand Partner & Judge)",
      "MAX URB_N (@max_urban)",
      "Wanandaf Collective",
      "Clan Bokka Phod (CBP)"
    ],
    highlights: [
      { label: "Brand Partner", value: "MAX URB_N (UN-MUTE Campaign)" },
      { label: "Role", value: "Brand Collaboration & Competition Judge" },
      { label: "Venue", value: "Concept01, 1st Block Koramangala" },
      { label: "Collective", value: "Wanandaf × Clan Bokka Phod" }
    ],
    media: [
      {
        type: "image",
        src: "/shows/max-urban-rap-hunt.webp",
        caption: "Official MAX URB_N 'Lets UN-MUTE — The Rap Tour / The Rap Hunt' campaign artwork.",
        tag: "OFFICIAL CAMPAIGN ART"
      },
      {
        type: "image",
        src: "/shows/wanandaf-cypher-1.webp",
        caption: "Loud Silence (front right) on the ground with the Wanandaf street cypher circle in Bengaluru.",
        tag: "CYPHER ARCHIVE"
      },
      {
        type: "image",
        src: "/shows/wanandaf-court.webp",
        caption: "The Bengaluru underground hip-hop community mobilized by Wanandaf for the Rap Hunt.",
        tag: "COMMUNITY SHOT"
      }
    ],
    sources: [
      {
        label: "Official Event Page — The Rap Hunt",
        publication: "Urbanaut Bengaluru",
        url: "https://urbanaut.app/spot/maxurbanxwanandafraphunt",
        snippet: "MAX URB_N x Wanandaf THE RAP HUNT | Concept01, Koramangala, Bengaluru — Sunday, 27 September 2026."
      }
    ]
  },
  {
    id: 3,
    slug: "the-humming-tree-luru-finale",
    dossierCode: "LS-2026 // 03",
    title: "The Humming Tree Return (LURU #5 Finale)",
    subtitle: "Returning to Bengaluru's iconic indie room after a decade to tear down the LURU Magazine Issue #5 launch festival finale.",
    location: "The Humming Tree, Indiranagar, BLR",
    venueDetail: "100 Feet Road, Indiranagar, Bengaluru (12,000 sq. ft. Reopened Venue)",
    date: "Sep 2026",
    fullDate: "Sunday, September 20, 2026",
    attendees: "LURU Magazine Feature & Headliner",
    type: "Headline",
    pullQuote: {
      text: "The finale blowout on Sep 20 at The Humming Tree brings all the musical madness to a head! Next act on stage, CBP & Co will pop off. For this set, Kali, Smokey the Ghost, Loud Silence, and Pasha Bhai will be spitting rhymes.",
      attribution: "Joshua Muyiwa — LURU Magazine Newsletter ('LURU Brings The Party To The Humming Tree!')"
    },
    story: [
      "For anyone who came up in Bengaluru's independent music scene in the mid-2010s, The Humming Tree in Indiranagar wasn't just a gig room—it was hallowed ground. After closing its original doors in 2019 and returning in 2026 as a massive 12,000 sq. ft., 600+ capacity performance space on 100 Feet Road, stepping back onto that stage carried a decade of unfinished history for Shubhankar Das.",
      "The occasion matched the weight of the return: the finale blowout of LURU Magazine's month-long 7-venue launch festival for Issue N°05, 'The Music Edit'—a print-only metallic-cover anthology chronicling Bengaluru's deep musical DNA, where a physical copy of Issue #5 served as the entry ticket through the doors.",
      "Following B-Boy Shawn's 32-dancer Monsoon Jam breaking battle and right before Bengaluru rock legends Thermal And A Quarter closed the night, Loud Silence stormed the stage alongside Neelasandra crew CBP & Co, Smokey the Ghost, Pasha Bhai, and Kali—delivering a ruthless, high-velocity multilingual set that turned a ten-year homecoming into pure carnage."
    ],
    lineup: [
      "Loud Silence",
      "Smokey the Ghost",
      "Pasha Bhai",
      "Kali",
      "CBP & Co",
      "Thermal And A Quarter",
      "B-Boy Shawn & Black Ice Crew (Monsoon Jam)",
      "Jordindian & DJ Ritz"
    ],
    highlights: [
      { label: "Publication", value: "LURU Magazine — Issue N°05: The Music Edit" },
      { label: "Venue Milestone", value: "Return to The Humming Tree After a Decade" },
      { label: "Billing", value: "Finale Blowout Showcase (w/ CBP & Co)" },
      { label: "Entry Format", value: "Print Copy of LURU Issue #5 as Ticket" }
    ],
    media: [
      {
        type: "image",
        src: "/shows/luru-issue-05-cover.png",
        caption: "Official metallic holographic cover of LURU Magazine Issue N°05: 'The Music Edit' (September 2026).",
        tag: "LURU ISSUE #5 COVER"
      },
      {
        type: "image",
        src: "/shows/luru-humming-tree.jpg",
        caption: "Official LURU Newsletter feature visual for 'LURU Brings The Party To The Humming Tree!' (Sept 20, 2026).",
        tag: "FESTIVAL FINALE PRESS"
      },
      {
        type: "image",
        src: "/shows/luru-magazine.jpg",
        caption: "LURU Magazine print edition—Bengaluru's slow-journalism print publication celebrating the city's culture.",
        tag: "PRINT ARCHIVE"
      }
    ],
    sources: [
      {
        label: "Read LURU Newsletter Feature",
        publication: "LURU Magazine (by Joshua Muyiwa)",
        url: "https://newsletter.lurumagazine.com/archive/brings-party-humming-tree",
        snippet: "\"For this set, Kali, Smokey the Ghost, Loud Silence, and Pasha Bhai will be spitting rhymes.\""
      },
      {
        label: "Issue N°05: The Music Edit",
        publication: "LURU Magazine Store",
        url: "https://www.lurumagazine.com/products/issue-n-05-the-music-edit",
        snippet: "\"Issue N°05 travels through Bengaluru: seven events, seven venues, ending at The Humming Tree.\""
      }
    ]
  },
  {
    id: 4,
    slug: "opening-for-french-montana",
    dossierCode: "LS-2026 // 04",
    title: "Opening for French Montana",
    subtitle: "Supporting global hip-hop heavyweight French Montana at his first full-length headline concert in India.",
    location: "Royal Stag BoomBox, Hyderabad",
    venueDetail: "Gachibowli Indoor Stadium, Hyderabad",
    date: "Aug 2026",
    fullDate: "Saturday, August 22, 2026",
    attendees: "International Headline Support",
    type: "Support",
    pullQuote: {
      text: "From three consecutive years touring five Indian cities with Royal Stag 'Live It Large' to warming up the arena for French Montana's historic India concert debut.",
      attribution: "Tour Dossier — Royal Stag BoomBox Season 4 Finale"
    },
    story: [
      "On August 22, 2026, Moroccan-American multi-platinum rap star French Montana ('Unforgettable', 'Pop That') touched down at Gachibowli Indoor Stadium in Hyderabad for his first-ever full-length headline concert in India, serving as the Season 4 grand finale of Royal Stag BoomBox.",
      "Having built a multi-year relationship with the Royal Stag stage—previously completing a five-city national 'Live It Large' tour for three consecutive years alongside his crew Graffiti—Loud Silence stepped up as an opening act on the bill.",
      "In front of a packed stadium crowd primed for international hip-hop, Shubhankar proved that homegrown South Indian underground rap can hold a massive arena—bridging rapid-fire technical bars and multilingual cadences before the global headliner took the mic."
    ],
    lineup: [
      "French Montana (Headliner)",
      "Loud Silence (Opening Support)",
      "Graffiti Crew",
      "Royal Stag BoomBox Season 4 Lineup"
    ],
    highlights: [
      { label: "Headliner", value: "French Montana (India Full-Concert Debut)" },
      { label: "Festival Property", value: "Royal Stag BoomBox — Season 4 Finale" },
      { label: "Arena", value: "Gachibowli Indoor Stadium, Hyderabad" },
      { label: "Date", value: "August 22, 2026" }
    ],
    media: [
      {
        type: "image",
        src: "/Loud_silence.jpg",
        caption: "Loud Silence — From Bengaluru street cyphers to supporting international arena headliners.",
        tag: "ARTIST PORTRAIT"
      },
      {
        type: "placeholder",
        caption: "Gachibowli Indoor Stadium, Hyderabad — Royal Stag BoomBox Season 4 Finale (August 22, 2026).",
        tag: "ARENA TELEMETRY"
      }
    ],
    sources: [
      {
        label: "Artist Instagram Reels & Tour Archive",
        publication: "@thereal_loudsilence",
        url: "https://www.instagram.com/thereal_loudsilence/",
        snippet: "Live stage clips and backstage updates from Loud Silence's 2026 tour run."
      }
    ]
  },
  {
    id: 5,
    slug: "bbq1-battle-league-karnataka",
    dossierCode: "LS-2026 // 05",
    title: "#BBQ1 — First Battle League of Karnataka",
    subtitle: "Spearheading Karnataka's first structured, contact-free live battle rap league and headlining the showcase card in Koramangala.",
    location: "Kesari Studio, Koramangala, Bangalore",
    venueDetail: "Kesari - The Memory Studio, 3rd Floor, #33, 60 Feet Rd, 5th Block, Koramangala, Bengaluru",
    date: "Jul 2026",
    fullDate: "Saturday, July 4, 2026",
    attendees: "Wanandaf Battle Rap & Live Showcase",
    type: "Battle League",
    pullQuote: {
      text: "India has seen rap shows, but the audience has never seen Battle Rap like this. It's a lyric-driven, contact-free combat sport where the audience hangs onto every punchline, scheme, and rebuttal. Golden rule: Nobody talks during the rounds.",
      attribution: "#BBQ1 Official House Rules & NewsTrail India Feature (July 2026)"
    },
    story: [
      "On July 4, 2026, Wanandaf and Clan Bokka Phod locked down Kesari – The Memory Studio in 5th Block Koramangala for #BBQ1: Karnataka's first-ever structured, high-stakes live battle rap league. Modelled after global acapella battle leagues, the room enforced strict battle decorum: no sitting down, no phones out, zero alcohol or drugs, and dead silence during rounds so every multi-syllable scheme and rebuttal landed clean.",
      "Speaking to NewsTrail India for their feature 'BBQ1: Bengaluru's underground battle rap revival', Shubhankar Das (Loud Silence) traced how the city's battle culture had evolved from old text-based battles on Orkut and Facebook groups into a disciplined, face-to-face lyrical sport requiring rhythm, wordplay, and psychological resilience.",
      "Alongside a four-match battle card—headlined by CG vs. Vantage, Rawthor vs. Yogick (Compliment Battle), Ram vs. Kishan, and Aaron vs. FeRal—Loud Silence took over the 6:00 PM Live Hip-Hop Showcase slot alongside Pasha Bhai and Agaahi before the room opened up for an 8:30 PM open cypher."
    ],
    lineup: [
      "Loud Silence (Live Showcase Headliner)",
      "Pasha Bhai (Live Showcase)",
      "Agaahi (Live Showcase)",
      "CG vs. Vantage (Main Event Battle)",
      "Rawthor vs. Yogick (Compliment Battle)",
      "Ram vs. Kishan (Exhibition Match 1)",
      "Aaron vs. FeRal (Exhibition Match 2)",
      "Wanandaf & Clan Bokka Phod"
    ],
    highlights: [
      { label: "Historic First", value: "First Structured Battle League of Karnataka" },
      { label: "Run of Show", value: "4:20 PM Gates • 6 PM Showcases • 7 PM Battles" },
      { label: "House Rule", value: "Absolute Silence During Rounds • Standing Room Only" },
      { label: "Ticket Tiers", value: "Meter (₹456) & Meter Mele Wanandaf (₹684)" }
    ],
    media: [
      {
        type: "image",
        src: "/shows/bbq1-loud-silence.webp",
        caption: "Official #BBQ1 Artist Poster: 'LOUD SILENCE — LIVE @ KESARI #BBQ1 — 4th July '26 gates open at 4:20' featuring Kannada, Urdu/Dakhni, and Hindi script.",
        tag: "SOLO ARTIST POSTER"
      },
      {
        type: "image",
        src: "/shows/bbq1-cover.webp",
        caption: "Official Wanandaf #BBQ1 Battles Showcase key art.",
        tag: "EVENT KEY ART"
      },
      {
        type: "image",
        src: "/shows/bbq1-gallery-1.webp",
        caption: "Full #BBQ1 Battle & Showcase Card billing CG, Vantage, RawThor, Feral, Aaron, Ram, Kishan, Yogik, Pasha Bhai, Agaahi, and Loud Silence at Kesari Studios.",
        tag: "FULL LINEUP CARD"
      },
      {
        type: "image",
        src: "/shows/bbq1-newstrail.jpg",
        caption: "Press clipping from NewsTrail India's coverage of #BBQ1 ('BBQ1: Bengaluru's underground battle rap revival').",
        tag: "NEWSTRAIL PRESS PHOTO"
      },
      {
        type: "image",
        src: "/shows/bbq1-pasha-bhai.webp",
        caption: "Co-headliner Pasha Bhai's official #BBQ1 showcase poster.",
        tag: "CO-HEADLINER POSTER"
      }
    ],
    sources: [
      {
        label: "Read NewsTrail India Feature",
        publication: "NewsTrail India (Bengaluru Edition)",
        url: "https://newstrailindia.com/inner.php?id=30366",
        snippet: "\"BBQ1: Bengaluru's underground battle rap revival\" — featuring Shubhankar Das (Loud Silence) on professionalizing battle rap in Karnataka."
      },
      {
        label: "Official #BBQ1 Event & Battle Card",
        publication: "Urbanaut Bengaluru",
        url: "https://urbanaut.app/spot/bbq1-wanandaf-battle-rap-and-hip-hop-showcase",
        snippet: "Live Acts: Loud Silence | Agaahi | Pasha Bhai • Date: July 4th • Venue: Kesari - The Memory Studio, Koramangala."
      }
    ]
  },
  {
    id: 6,
    slug: "hip-hop-rap-battle-judge",
    dossierCode: "LS-2026 // 06",
    title: "Hip-Hop & Rap Battle Competitions",
    subtitle: "Serving on the official judging panel across two live Bengaluru rap and hip-hop competitions.",
    location: "Bangalore, IN",
    venueDetail: "Koramangala & Whitefield Underground Circuits, Bengaluru",
    date: "2025-26",
    fullDate: "2025 – 2026 Season",
    attendees: "Official Judge (2 Competitions)",
    type: "Judge",
    pullQuote: {
      text: "Battle rap is a disciplined, lyrical art form—distinct from simply trading insults—that requires rhythm, wordplay, and resilience.",
      attribution: "Shubhankar Das (Loud Silence) on Judging & Battle Craft"
    },
    story: [
      "Having stood on the other side of the mic as the Red Bull Spotlight Bangalore winner and national runner-up on Raftaar's 'Oho Scene Change', Shubhankar Das knows exactly what separates a rehearsed bedroom verse from a stage-ready emcee.",
      "Across the 2025–2026 season, Loud Silence was invited to judge two live rap and hip-hop competitions in Bengaluru, evaluating emerging lyricists on multi-syllable rhyme schemes, pocket control, stage presence, and freestyle adaptability.",
      "Rather than acting as a distant gatekeeper, his role on the judging bench is an extension of his work with Wanandaf, The Umbrella Project, and the Indian Rap League—mentoring younger Kannada, Dakhni, Hindi, and English rappers and pushing Bengaluru's technical bar higher every season."
    ],
    lineup: [
      "Loud Silence (Official Judge)",
      "Wanandaf Collective",
      "Bengaluru Underground Emcees"
    ],
    highlights: [
      { label: "Role", value: "Head Judge (2 Live Competitions)" },
      { label: "Judging Criteria", value: "Cadence, Wordplay, Delivery & Rebuttals" },
      { label: "Circuit", value: "Bengaluru Underground & College Showdowns" },
      { label: "Season", value: "2025 – 2026" }
    ],
    media: [
      {
        type: "image",
        src: "/shows/wanandaf-cypher-3.webp",
        caption: "Shubhankar Das (Loud Silence, center-left) surrounded by Bengaluru's next generation of underground rappers and battle emcees.",
        tag: "COMMUNITY & MENTORSHIP"
      },
      {
        type: "image",
        src: "/shows/wanandaf-cypher-2.webp",
        caption: "Bengaluru hip-hop community gathering and cypher showdown.",
        tag: "SCENE ARCHIVE"
      }
    ],
    sources: [
      {
        label: "Artist Instagram & Judging Updates",
        publication: "@thereal_loudsilence",
        url: "https://www.instagram.com/thereal_loudsilence/",
        snippet: "Highlights and recaps from live rap battle judging panels in Bengaluru."
      }
    ]
  },
  {
    id: 7,
    slug: "royal-stag-live-it-large-tour",
    dossierCode: "LS-2024 // 07",
    title: "Royal Stag \"Live It Large\" Tour",
    subtitle: "Three consecutive years touring five Indian cities alongside the Graffiti Crew for 20,000+ fans.",
    location: "5 Cities, India",
    venueDetail: "Multi-City Arena & Festival Circuit Across India",
    date: "2021-24",
    fullDate: "2021 – 2024 (3 Consecutive Annual Tours)",
    attendees: "20,000+ (w/ Graffiti Crew)",
    type: "Support",
    pullQuote: {
      text: "Three years on the road, five cities, and twenty thousand hands in the air—turning underground Bangalore energy into a national touring machine with the Graffiti Crew.",
      attribution: "Tour Archive — Royal Stag 'Live It Large' (2021–2024)"
    },
    story: [
      "Between 2021 and 2024, Loud Silence locked in one of the longest-running touring streaks for an independent Bengaluru rapper: completing a five-city national 'Live It Large' tour with Royal Stag for three consecutive years alongside his crew, Graffiti.",
      "Performing to cumulative crowds exceeding 20,000 people across five major Indian markets, the tour demanded a setlist that could connect instantly with massive, diverse audiences who didn't all speak the same language.",
      "That multi-city road testing sharpened Loud Silence's signature five-language live switch—moving effortlessly between English, Hindi, Kannada, Bengali, and Dakhni while blending boom-bap, trap-metal, and chopper flows on large-format stages."
    ],
    lineup: [
      "Loud Silence",
      "Graffiti Crew",
      "Royal Stag 'Live It Large' Roster"
    ],
    highlights: [
      { label: "Tour Span", value: "3 Consecutive Years (2021–2024)" },
      { label: "Routing", value: "5 Cities Across India" },
      { label: "Crew", value: "Graffiti Crew" },
      { label: "Cumulative Crowd", value: "20,000+ Attendees" }
    ],
    media: [
      {
        type: "image",
        src: "/Loud_silence.jpg",
        caption: "Loud Silence — 5-city national touring veteran with the Graffiti Crew.",
        tag: "TOUR ARCHIVE"
      },
      {
        type: "placeholder",
        caption: "5-City National Tour Routing — Royal Stag 'Live It Large' w/ Graffiti Crew (2021–2024).",
        tag: "TOUR TELEMETRY"
      }
    ],
    sources: [
      {
        label: "Official Spotify Artist Profile",
        publication: "Spotify",
        url: "https://open.spotify.com/artist/7rpgKYrHf6PqwG0ancMOVl",
        snippet: "Stream the tracks performed live across the 2021–2024 5-city national tour."
      }
    ]
  },
  {
    id: 8,
    slug: "opening-for-seedhe-maut",
    dossierCode: "LS-2023 // 08",
    title: "Opening for Seedhe Maut",
    subtitle: "Packing out Gylt and Fandom in Bengaluru as direct support for Delhi hip-hop duo Seedhe Maut.",
    location: "Gylt & Fandom, Bangalore",
    venueDetail: "GYLT (Byg Brewski, Hennur) & Fandom at Gilly's Redefined (Koramangala), Bengaluru",
    date: "2023",
    fullDate: "2023 Bengaluru Tour Dates",
    attendees: "Sold Out (3,500+)",
    type: "Support",
    pullQuote: {
      text: "Two of Bengaluru's most electric rooms—Gylt and Fandom—sold out to the rafters, moshpits open from the very first opening bar.",
      attribution: "Show Archive — Seedhe Maut Bengaluru Support"
    },
    story: [
      "When Delhi rap phenomenon Seedhe Maut (Encore ABJ & Calm) brought their high-octane tour to Bengaluru, the shows at GYLT in Hennur and Fandom at Gilly's Redefined in Koramangala became instant sell-outs drawing over 3,500 rabid hip-hop heads.",
      "Selected to open the Bengaluru dates, Loud Silence walked out to a crowd that prides itself on knowing every syllable of Indian underground rap—and immediately matched the room's intensity with breathless double-time cadences and heavy trap-metal energy.",
      "Sharing the bill with Seedhe Maut cemented Loud Silence's reputation as one of Bengaluru's go-to live catalysts whenever national hip-hop heavyweights touch down in the 080."
    ],
    lineup: [
      "Seedhe Maut (Encore ABJ & Calm)",
      "Loud Silence (Opening Act)"
    ],
    highlights: [
      { label: "Headliner", value: "Seedhe Maut" },
      { label: "Bengaluru Venues", value: "GYLT (Hennur) & Fandom (Koramangala)" },
      { label: "Box Office", value: "100% Sold Out (3,500+ Combined)" },
      { label: "Year", value: "2023" }
    ],
    media: [
      {
        type: "placeholder",
        caption: "GYLT & Fandom, Bengaluru — Sold-out opening sets for Seedhe Maut (3,500+ attendees).",
        tag: "STAGE ARCHIVE"
      },
      {
        type: "image",
        src: "/Loud_silence.jpg",
        caption: "Loud Silence — High-velocity live support for Seedhe Maut in Bengaluru.",
        tag: "ARTIST ARCHIVE"
      }
    ],
    sources: [
      {
        label: "Watch Live Clips on Instagram",
        publication: "@thereal_loudsilence",
        url: "https://www.instagram.com/thereal_loudsilence/",
        snippet: "Stage footage and crowd recaps from GYLT and Fandom in Bengaluru."
      }
    ]
  },
  {
    id: 9,
    slug: "serendipity-arts-festival",
    dossierCode: "LS-2022 // 09",
    title: "Serendipity Arts Festival",
    subtitle: "Representing South Indian multilingual hip-hop at India's premier multidisciplinary arts festival in Goa.",
    location: "Panaji, Goa",
    venueDetail: "Mandovi Riverfront & Cultural Precincts, Panaji, Goa",
    date: "2022",
    fullDate: "December 2022 Edition",
    attendees: "Featured Live Act",
    type: "Festival",
    pullQuote: {
      text: "Right now I just want to explore music universally... mixing classical hip-hop, mantras, and shlokas with underground rap across five languages.",
      attribution: "Shubhankar Das (Loud Silence) on Genre-Bending Live Sets"
    },
    story: [
      "Curated across the heritage precincts and riverfront stages of Panaji, Goa, the Serendipity Arts Festival is one of South Asia's most respected interdisciplinary cultural gatherings—bringing together experimental music, theatre, visual art, and performance.",
      "Performing as a featured live act, Loud Silence brought the raw, polyglot pulse of Bengaluru's Cottonpet lanes into an arts-festival context—demonstrating how underground rap in Kannada, Bengali, Hindi, Dakhni, and English functions as contemporary street poetry.",
      "His set highlighted the philosophical evolution of his moniker: pairing the rebellious velocity of his early 'Mc Zombii' days with reflective, genre-blending arrangements that resonated far beyond traditional hip-hop purists."
    ],
    lineup: [
      "Loud Silence (Featured Performer)",
      "Serendipity Arts Festival Music Curation"
    ],
    highlights: [
      { label: "Festival", value: "Serendipity Arts Festival" },
      { label: "Location", value: "Panaji, Goa" },
      { label: "Sonic Palette", value: "Multilingual Rap, Classical & Lo-Fi Fusion" },
      { label: "Billing", value: "Featured Live Act" }
    ],
    media: [
      {
        type: "placeholder",
        caption: "Serendipity Arts Festival, Panaji, Goa — Featured multidisciplinary hip-hop performance.",
        tag: "FESTIVAL ARCHIVE"
      },
      {
        type: "image",
        src: "/Loud_silence.jpg",
        caption: "Shubhankar Das (Loud Silence) — Bridging street rap and experimental arts.",
        tag: "PORTRAIT"
      }
    ],
    sources: [
      {
        label: "Serendipity Arts Festival Official Site",
        publication: "Serendipity Arts Foundation",
        url: "https://serendipityartsfestival.com/",
        snippet: "India's premier multidisciplinary arts festival hosted annually across Panaji, Goa."
      }
    ]
  },
  {
    id: 10,
    slug: "goa-hip-hop-festival",
    dossierCode: "LS-2022 // 10",
    title: "Goa Hip-Hop Festival",
    subtitle: "Delivering a high-tempo 5,000+ crowd main-stage performance at the Goa Hip-Hop Festival.",
    location: "Goa, IN",
    venueDetail: "Open-Air Festival Grounds, Goa",
    date: "2022",
    fullDate: "2022 Festival Edition",
    attendees: "5,000+",
    type: "Festival",
    pullQuote: {
      text: "Five thousand heads under the coastal sky—bringing the 080 underground stampede straight to the Goa main stage.",
      attribution: "Festival Dossier — Goa Hip-Hop Festival 2022"
    },
    story: [
      "At the 2022 Goa Hip-Hop Festival, emcees, DJs, breakers, and graffiti writers from across the country converged on the coast for a massive celebration of independent Indian hip-hop culture in front of 5,000+ attendees.",
      "Representing Bengaluru on the festival bill, Loud Silence unleashed a relentless festival set engineered for open-air sound systems—combining razor-sharp chopper pockets with heavy basslines and call-and-response hooks.",
      "Alongside his appearances at Serendipity Arts Festival and Red Bull BC One, the Goa Hip-Hop Festival solidified his footprint on the national festival circuit outside Karnataka."
    ],
    lineup: [
      "Loud Silence",
      "National Independent Hip-Hop Lineup"
    ],
    highlights: [
      { label: "Event", value: "Goa Hip-Hop Festival" },
      { label: "Attendance", value: "5,000+ Festival Crowd" },
      { label: "Stage", value: "Main Festival Stage" },
      { label: "Year", value: "2022" }
    ],
    media: [
      {
        type: "placeholder",
        caption: "Goa Hip-Hop Festival (2022) — Main Stage live set for 5,000+ attendees.",
        tag: "FESTIVAL STAGE"
      },
      {
        type: "image",
        src: "/Loud_silence.jpg",
        caption: "Loud Silence — Representing Bengaluru at the Goa Hip-Hop Festival.",
        tag: "ARTIST ARCHIVE"
      }
    ],
    sources: [
      {
        label: "Songdew Verified Artist Press Kit",
        publication: "Songdew",
        url: "https://songdew.com/",
        snippet: "Verified festival and live performance credits for Bengaluru rapper Loud Silence."
      }
    ]
  },
  {
    id: 11,
    slug: "red-bull-bc-one-india",
    dossierCode: "LS-2021 // 11",
    title: "Red Bull BC One India Cypher",
    subtitle: "Special guest emcee performance at India's premier one-on-one breaking championship.",
    location: "India",
    venueDetail: "Red Bull BC One India Cypher Stage",
    date: "2021",
    fullDate: "2021 National Cypher Edition",
    attendees: "Special Guest Performer",
    type: "Festival",
    pullQuote: {
      text: "Where the country's sharpest B-Boys and B-Girls spin on the floor, the emcee on the mic has to match every freeze and power move beat for beat.",
      attribution: "Archive Note — Red Bull BC One India"
    },
    story: [
      "Following his breakout run as the Red Bull Spotlight Bengaluru winner and national finalist, Loud Silence remained a core voice in the Red Bull hip-hop ecosystem—returning as a special guest performer for the Red Bull BC One India Cypher.",
      "Because breaking and emceeing are twin pillars of original hip-hop culture, performing for a cypher packed with India's elite B-Boys and B-Girls required pure rhythmic pocket, high-BPM stamina, and authentic street energy.",
      "His connection with India's breaking community continues to this day—most recently sharing the bill with 12-time national breaking champion B-Boy Shawn and Black Ice Crew at The Humming Tree in September 2026."
    ],
    lineup: [
      "Loud Silence (Special Guest Emcee)",
      "Red Bull BC One India All-Stars & Breakers"
    ],
    highlights: [
      { label: "Platform", value: "Red Bull BC One India" },
      { label: "Role", value: "Special Guest Live Performer" },
      { label: "Discipline", value: "Hip-Hop & Breaking Culture Showcase" },
      { label: "Year", value: "2021" }
    ],
    media: [
      {
        type: "placeholder",
        caption: "Red Bull BC One India Cypher — Special guest emcee showcase.",
        tag: "RED BULL ARCHIVE"
      },
      {
        type: "image",
        src: "/Loud_silence.jpg",
        caption: "Loud Silence — Red Bull Spotlight Finalist & Red Bull BC One guest performer.",
        tag: "PORTRAIT"
      }
    ],
    sources: [
      {
        label: "Red Bull India Profile — Loud Silence",
        publication: "Red Bull India",
        url: "https://www.redbull.com/in-en/red-bull-spotlight-finalists-loud-silence",
        snippet: "Official Red Bull India artist profile documenting Shubhankar Das (Loud Silence)."
      }
    ]
  },
  {
    id: 12,
    slug: "oho-scene-change-raftaar",
    dossierCode: "LS-2021 // 12",
    title: "Oho Scene Change (Hosted by Raftaar)",
    subtitle: "National Runner-Up finish in Raftaar's rap showdown after a breathless fast-rap finale that left the judges stunned.",
    location: "Online / Mumbai",
    venueDetail: "National Live-Streamed Finale & Mumbai Broadcast",
    date: "2021",
    fullDate: "2021 Grand Finale",
    attendees: "Runner Up",
    type: "Finalist",
    pullQuote: {
      text: "Bhai, saans toh le le! (Brother, at least take a breath!)",
      attribution: "Raftaar — Reacting live during the 'Oho Scene Change' Grand Finale"
    },
    story: [
      "Organized and fronted by Indian hip-hop titan Raftaar alongside judges Hit Human and Shedy, 'Oho Scene Change' pitted the country's hungriest underground lyricists against each other in a high-pressure national rap competition.",
      "Representing Bengaluru in the grand finale, Loud Silence unleashed the full force of his chopper technique—a rapid-fire delivery honed from his early days clocking 750 words per minute—while refusing to sacrifice syllable clarity or punchline weight.",
      "During the live finale reaction, Raftaar famously paused to joke about Loud Silence needing to stop and take a breath, awarding him the National Runner-Up title in front of tens of thousands of live viewers across India."
    ],
    lineup: [
      "Loud Silence (National Runner-Up)",
      "Raftaar (Host & Head Judge)",
      "Hit Human (Judge)",
      "Shedy (Judge)"
    ],
    highlights: [
      { label: "Result", value: "National Runner-Up" },
      { label: "Host & Head Judge", value: "Raftaar (w/ Hit Human & Shedy)" },
      { label: "Signature Moment", value: "Breathless Chopper Finale Set" },
      { label: "Year", value: "2021" }
    ],
    media: [
      {
        type: "placeholder",
        caption: "Oho Scene Change Grand Finale (2021) — Hosted & judged by Raftaar.",
        tag: "BROADCAST ARCHIVE"
      },
      {
        type: "image",
        src: "/Loud_silence.jpg",
        caption: "Loud Silence — National Runner-Up on Raftaar's 'Oho Scene Change'.",
        tag: "FINALIST PORTRAIT"
      }
    ],
    sources: [
      {
        label: "Watch Oho Scene Change Finale Clips",
        publication: "YouTube Archive",
        url: "https://www.youtube.com/results?search_query=%22Oho+Scene+Change%22+%22Loud+Silence%22+Raftaar",
        snippet: "Grand finale performance and Raftaar's live reaction to Loud Silence on Oho Scene Change."
      }
    ]
  },
  {
    id: 13,
    slug: "tower-of-babel-wanandaf-cyphers",
    dossierCode: "LS-2021 // 13",
    title: "Tower of Babel & Wanandaf Street Cyphers",
    subtitle: "Uniting Bengaluru's underground across languages and religions from MG Road Metro to the Tower of Babel cypher series.",
    location: "MG Road Metro & Across Bangalore",
    venueDetail: "MG Road Metro Station, Cubbon Park & Public Spaces Across Bengaluru",
    date: "2021",
    fullDate: "2019 – 2021 Foundational Cypher Series",
    attendees: "Organizer & Featured Emcee",
    type: "Headline",
    pullQuote: {
      text: "For years, the cypher has been the rawest, most unfiltered proving ground in hip-hop culture—a place where reputations are built and destroyed in a matter of 16 bars.",
      attribution: "Wanandaf Collective — Street Cypher Ethos"
    },
    story: [
      "Long before Bengaluru's underground rappers had dedicated club nights or battle leagues, the scene was built on concrete steps and public pavements. Starting in 2019, Loud Silence became a central organizer and frontman in two movements that defined the city's street culture: the 'Tower of Babel' quarterly rap cyphers and the Wanandaf public cyphers at MG Road Metro Station.",
      "Named as a phonetic play on Bengaluru auto-rickshaw drivers demanding 'one-and-a-half' ('wanandaf') times the meter fare, Wanandaf turned public spaces into open-air rap accelerators. Simultaneously, the 'Tower of Babel' cypher series (Vol. 1 in Sep 2019, Vol. 2.0 in Dec 2019, and subsequent editions) explicitly united emcees across Kannada, Dakhni, Tamil, Hindi, Bengali, and English.",
      "That exact multilingual street ethos—alongside his Hindi and Bangla verses on Ankith Gupta's Guinness World Record single '7500' (which featured 14 languages on a single CD track)—established Loud Silence as the linguistic bridge of Bengaluru hip-hop."
    ],
    lineup: [
      "Loud Silence (Organizer & Emcee)",
      "Wanandaf Collective",
      "Tower of Babel Cypher Roster",
      "Pasha Bhai, AKX, King Sinister & BLR Underground"
    ],
    highlights: [
      { label: "Cypher Properties", value: "Tower of Babel (1.0 & 2.0) + Wanandaf" },
      { label: "Landmark Spot", value: "MG Road Metro Station & Cubbon Park" },
      { label: "Languages Spoken", value: "Kannada, Dakhni, Hindi, Bengali & English" },
      { label: "World Record Tie-In", value: "Guinness Record Track '7500' (14 Languages)" }
    ],
    media: [
      {
        type: "image",
        src: "/shows/wanandaf-cypher-1.webp",
        caption: "Loud Silence (front right) at a night street cypher in Bengaluru with the Wanandaf crew.",
        tag: "NIGHT CYPHER"
      },
      {
        type: "image",
        src: "/shows/wanandaf-cypher-2.webp",
        caption: "Daytime park cypher gathering uniting rappers across Bengaluru.",
        tag: "PARK CYPHER"
      },
      {
        type: "image",
        src: "/shows/wanandaf-cypher-3.webp",
        caption: "Loud Silence (center-left) with Bengaluru underground cypher emcees.",
        tag: "CREW ARCHIVE"
      },
      {
        type: "image",
        src: "/shows/wanandaf-logo.webp",
        caption: "Official Wanandaf ('1 1/2') collective emblem.",
        tag: "COLLECTIVE EMBLEM"
      }
    ],
    sources: [
      {
        label: "Watch 'Tower of Babel' Bangalore Rap Cypher",
        publication: "YouTube",
        url: "https://www.youtube.com/results?search_query=%22Tower+of+Babel%22+%22Bangalore+Rap+Cypher%22+%22Loud+Silence%22",
        snippet: "Tower of Babel | Bangalore Rap Cypher (1.0 & 2.0) featuring Loud Silence."
      },
      {
        label: "Red Bull Feature on Bengaluru Cyphers",
        publication: "Red Bull India",
        url: "https://www.redbull.com/in-en/red-bull-spotlight-finalists-loud-silence",
        snippet: "Documents Shubhankar Das's work organizing cyphers for budding Bengaluru rappers since 2019."
      }
    ]
  },
  {
    id: 14,
    slug: "meter-down-vol-one",
    dossierCode: "LS-2021 // 14",
    title: "Meter Down — Vol. One (by Wanandaf)",
    subtitle: "Co-headlining Indiranagar Social as 'India's fastest rapper' to launch Wanandaf's flagship underground gig series.",
    location: "Indiranagar Social, Bangalore",
    venueDetail: "Indiranagar Social, 80 Feet Road, Indiranagar, Bengaluru 560075",
    date: "Jan 2021",
    fullDate: "Sunday, January 17, 2021 • 7:30 PM",
    attendees: "Co-Headliner",
    type: "Headline",
    pullQuote: {
      text: "Meter Down aims to unite Bangalore's rappers with the people who always wanted a hip-hop scene in the Garden City. Volume One features rising star Tintin, OG King Sinister, Kannada wonderkid MC Suhas, and India's fastest rapper, Loud Silence.",
      attribution: "TicketFairy Official Event Billing — Meter Down Vol. One (Jan 17, 2021)"
    },
    story: [
      "On Sunday, January 17, 2021 at 7:30 PM, Wanandaf teamed up with Indiranagar Social to launch 'Meter Down Vol. One'—a bi-monthly live property built to move Bengaluru's underground hip-hop community from street corners onto a proper club sound system.",
      "Continuing the Bengaluru auto-rickshaw metaphor ('Wanandaf' meaning one-and-a-half fare, and 'Meter Down' signaling the ride has officially started), Volume One curated a four-artist bill representing every corner of the Garden City's rap spectrum.",
      "Billed on the official TicketFairy poster as 'India's fastest rapper, Loud Silence' alongside Bengaluru OG King Sinister, Kannada wonderkid MC Suhas, and rising star Tintin, Shubhankar tore through a socially distanced, limited-capacity room that proved Bengaluru's underground could pack out Indiranagar's premier venue."
    ],
    lineup: [
      "Loud Silence (Co-Headliner)",
      "King Sinister",
      "MC Suhas",
      "Tintin",
      "Wanandaf × Indiranagar Social"
    ],
    highlights: [
      { label: "Official Billing", value: "\"India's Fastest Rapper, Loud Silence\"" },
      { label: "Venue", value: "Indiranagar Social (560075), Bengaluru" },
      { label: "Date & Time", value: "Sunday, 17 January 2021 • 07:30 PM" },
      { label: "Curated By", value: "Social × Wanandaf" }
    ],
    media: [
      {
        type: "image",
        src: "/shows/meter-down-vol1.jpg",
        caption: "Official 'Indiranagar Social × Wanandaf Presents Meter Down' Vol. One event poster (January 17, 2021).",
        tag: "OFFICIAL EVENT POSTER"
      },
      {
        type: "image",
        src: "/shows/wanandaf-court.webp",
        caption: "The Wanandaf collective that launched Meter Down to give Garden City rappers a dedicated stage.",
        tag: "COLLECTIVE ARCHIVE"
      }
    ],
    sources: [
      {
        label: "Official TicketFairy Event Archive",
        publication: "Ticket Fairy",
        url: "https://www.ticketfairy.com/event/meter-down-vol-one-17jan2021",
        snippet: "\"Volume One features four incredible artists: rising star Tintin, OG King Sinister, Kannada wonderkid MC Suhas, and India's fastest rapper, Loud Silence.\""
      }
    ]
  },
  {
    id: 15,
    slug: "red-bull-spotlight-finale",
    dossierCode: "LS-2020 // 15",
    title: "Red Bull Spotlight Finale",
    subtitle: "Winning the Bengaluru qualifiers and representing the 080 at the Red Bull Spotlight National Finale in Mumbai.",
    location: "Bangalore / Mumbai, IN",
    venueDetail: "Bengaluru Regional Qualifiers & Mumbai National Residency / Finale",
    date: "2020",
    fullDate: "2019 Qualifiers – 2020 National Finale",
    attendees: "BLR Winner & National Finalist",
    type: "Finalist",
    pullQuote: {
      text: "It feels great to win the Red Bull Spotlight Bangalore qualifiers. Right now I just want to explore music universally—mixing classical hip-hop, mantras, and shlokas with hip-hop. Life is a freestyle.",
      attribution: "Shubhankar Das (Loud Silence) — Deccan Chronicle & Red Bull India Interview"
    },
    story: [
      "Red Bull Spotlight was designed as a nationwide hunt to identify the most original emerging hip-hop voices from every region of India. Outlasting stiff competition across the Garden City, Shubhankar Das (Loud Silence) won the Bengaluru regional qualifiers to claim the city's crown.",
      "Advancing to the national stage in Mumbai, he spent a week in intensive mentorship, studio workshops, and cypher sessions alongside the top regional winners from across India before competing in the Red Bull Spotlight National Finale.",
      "Featured in Red Bull India and Deccan Chronicle, his Spotlight run introduced a national audience to his evolution: a rapper who started out clocking 750 words per minute in 2014 before expanding into a five-language artist blending boom-bap, trap, metal, rock, and Indian classical shlokas."
    ],
    lineup: [
      "Loud Silence (Bengaluru Winner & National Finalist)",
      "Red Bull Spotlight National Top 8 Finalists & Mentors"
    ],
    highlights: [
      { label: "Regional Title", value: "Red Bull Spotlight Bengaluru Winner" },
      { label: "National Standing", value: "Top National Finalist (Mumbai Finale)" },
      { label: "Press Coverage", value: "Red Bull India & Deccan Chronicle" },
      { label: "Personal Mantra", value: "\"Life is a Freestyle\"" }
    ],
    media: [
      {
        type: "image",
        src: "/Loud_silence.jpg",
        caption: "Shubhankar Das (Loud Silence) — Red Bull Spotlight Bengaluru Winner & National Finalist.",
        tag: "SPOTLIGHT PORTRAIT"
      },
      {
        type: "placeholder",
        caption: "Red Bull Spotlight National Finale, Mumbai — Representing Bengaluru on the national stage.",
        tag: "NATIONAL FINALE"
      }
    ],
    sources: [
      {
        label: "Official Red Bull India Feature",
        publication: "Red Bull India",
        url: "https://www.redbull.com/in-en/red-bull-spotlight-finalists-loud-silence",
        snippet: "\"Meet the Red Bull Spotlight Finalists: Loud Silence\" — Full profile on Shubhankar Das's journey from 2014 to the Mumbai national finale."
      }
    ]
  },
  {
    id: 16,
    slug: "umbrella-project-indian-rap-league",
    dossierCode: "LS-2020 // 16",
    title: "The Umbrella Project & Indian Rap League",
    subtitle: "Co-founding grassroots rap battle leagues and charity relief showcases to connect lyricists across India.",
    location: "Bangalore / Pan-India",
    venueDetail: "Bengaluru Underground Venues & Online Pan-India Cypher Network",
    date: "2020",
    fullDate: "2019 – Present (Community Initiative)",
    attendees: "Co-Founder & Host",
    type: "Battle League",
    pullQuote: {
      text: "Before waiting for mainstream labels to build stages in the South, we built our own leagues, our own cyphers, and our own relief funds.",
      attribution: "Community Archive — The Umbrella Project & Indian Rap League"
    },
    story: [
      "Long before his 2026 showcase at #BBQ1, Shubhankar Das was already laying the structural bricks for independent rap organization through two self-built initiatives: 'The Umbrella Project' and the 'Indian Rap League' (IRL).",
      "Created to connect underground lyricists across city borders, the Indian Rap League provided a competitive arena for battle rappers and technical writers to test their pen game when live hip-hop infrastructure in South India was still scarce.",
      "Through 'The Umbrella Project', Loud Silence also mobilized fellow independent musicians to host charity gigs and raise relief funds—proving that hip-hop in Bengaluru is a community support system first and an industry second."
    ],
    lineup: [
      "Loud Silence (Founder & Host)",
      "The Umbrella Project Collective",
      "Indian Rap League Roster"
    ],
    highlights: [
      { label: "Organizations", value: "The Umbrella Project & Indian Rap League" },
      { label: "Role", value: "Founder, Organizer & Battle Host" },
      { label: "Mission", value: "Lyricist Network & Charity Relief Funds" },
      { label: "Reach", value: "Bengaluru & Pan-India Underground" }
    ],
    media: [
      {
        type: "image",
        src: "/shows/wanandaf-cypher-3.webp",
        caption: "Grassroots hip-hop organizing in Bengaluru—connecting lyricists from the ground up.",
        tag: "COMMUNITY ARCHIVE"
      },
      {
        type: "image",
        src: "/Loud_silence.jpg",
        caption: "Shubhankar Das (Loud Silence) — Co-founder of The Umbrella Project and Indian Rap League.",
        tag: "FOUNDER PORTRAIT"
      }
    ],
    sources: [
      {
        label: "Artist Community & Cypher Updates",
        publication: "@thereal_loudsilence",
        url: "https://www.instagram.com/thereal_loudsilence/",
        snippet: "Community cyphers, battle league announcements, and relief initiatives."
      }
    ]
  },
  {
    id: 17,
    slug: "opening-for-ayushmann-khurrana",
    dossierCode: "LS-2019 // 17",
    title: "Opening for Ayushmann Khurrana",
    subtitle: "Warming up a 10,000+ festival crowd at Sunday Soul Sante in Bengaluru ahead of Ayushmann Khurrana.",
    location: "Sunday Soul Sante, Bangalore",
    venueDetail: "Jayamahal Palace Grounds / Sunday Soul Sante Main Stage, Bengaluru",
    date: "2019",
    fullDate: "2019 Edition — Sunday Soul Sante",
    attendees: "10,000+",
    type: "Support",
    pullQuote: {
      text: "Ten thousand people at Sunday Soul Sante—turning a mainstream lifestyle festival crowd into a live hip-hop amphitheatre.",
      attribution: "Show Archive — Sunday Soul Sante Bengaluru (2019)"
    },
    story: [
      "Sunday Soul Sante is one of Bengaluru's largest open-air cultural, art, and music festivals, regularly drawing over 10,000 attendees for its flagship evening concerts.",
      "Tapped as an opening act for Bollywood actor, singer, and National Award winner Ayushmann Khurrana (and his band Ayushmann Bhava), Loud Silence stepped onto one of the biggest stages of his early career.",
      "Performing original underground rap to a massive 10,000+ crossover audience proved that his stage presence could command a giant festival ground just as effectively as an intimate underground cypher."
    ],
    lineup: [
      "Ayushmann Khurrana (Headliner)",
      "Loud Silence (Opening Act)",
      "Sunday Soul Sante Main Stage Roster"
    ],
    highlights: [
      { label: "Headliner", value: "Ayushmann Khurrana" },
      { label: "Festival", value: "Sunday Soul Sante, Bengaluru" },
      { label: "Attendance", value: "10,000+ Festival Crowd" },
      { label: "Year", value: "2019" }
    ],
    media: [
      {
        type: "placeholder",
        caption: "Sunday Soul Sante Main Stage, Bengaluru — Opening set for Ayushmann Khurrana (10,000+ crowd).",
        tag: "MAIN STAGE ARCHIVE"
      },
      {
        type: "image",
        src: "/Loud_silence.jpg",
        caption: "Loud Silence — Early main-stage breakthrough in Bengaluru (2019).",
        tag: "ARTIST PORTRAIT"
      }
    ],
    sources: [
      {
        label: "Artist Live Archive",
        publication: "@thereal_loudsilence",
        url: "https://www.instagram.com/thereal_loudsilence/",
        snippet: "Verified live performance credit from Sunday Soul Sante Bengaluru."
      }
    ]
  },
  {
    id: 18,
    slug: "opening-for-divine-gully-gang",
    dossierCode: "LS-2019 // 18",
    title: "Opening for Divine (Gully Gang)",
    subtitle: "Sharing the UB City amphitheatre bill in Bengaluru with Indian street-rap pioneer Divine and Gully Gang.",
    location: "UB City, Bangalore",
    venueDetail: "The Collection, UB City Amphitheatre, Vittal Mallya Road, Bengaluru",
    date: "2019",
    fullDate: "2019 UB City Concert, Bengaluru",
    attendees: "8,000+",
    type: "Support",
    pullQuote: {
      text: "The year Gully Boy cracked open Indian hip-hop nationwide, Cottonpet's own voice stood on the UB City stage to welcome Divine and Gully Gang to Bengaluru.",
      attribution: "Show Archive — UB City Bengaluru (2019)"
    },
    story: [
      "2019 was the watershed year when Indian street rap exploded into the national consciousness, led by Mumbai's Divine and the Gully Gang movement.",
      "When Divine brought his high-energy live show to the heart of Bengaluru at UB City, Loud Silence took the stage as a supporting act—representing the raw, multilingual reality of Bengaluru's own gullies from Cottonpet.",
      "Performing in front of thousands of charged hip-hop fans at UB City marked a defining early milestone in Shubhankar's rise, linking Bengaluru's burgeoning rap movement directly with the pioneers of the Mumbai gully sound."
    ],
    lineup: [
      "Divine & Gully Gang (Headliner)",
      "Loud Silence (Supporting Act)"
    ],
    highlights: [
      { label: "Headliner", value: "Divine & Gully Gang" },
      { label: "Venue", value: "UB City, Vittal Mallya Road, Bengaluru" },
      { label: "Crowd Reach", value: "8,000+ Attendees" },
      { label: "Era", value: "2019 Watershed Hip-Hop Run" }
    ],
    media: [
      {
        type: "placeholder",
        caption: "UB City, Bengaluru — Supporting Divine & Gully Gang live in concert.",
        tag: "UB CITY ARCHIVE"
      },
      {
        type: "image",
        src: "/Loud_silence.jpg",
        caption: "Loud Silence — Representing Bengaluru alongside Divine & Gully Gang.",
        tag: "ARTIST PORTRAIT"
      }
    ],
    sources: [
      {
        label: "Artist Performance Archive",
        publication: "@thereal_loudsilence",
        url: "https://www.instagram.com/thereal_loudsilence/",
        snippet: "Archived live credit from UB City Bengaluru supporting Divine & Gully Gang."
      }
    ]
  },
  {
    id: 19,
    slug: "opening-for-chris-gayle",
    dossierCode: "LS-2019 // 19",
    title: "Opening for Chris Gayle",
    subtitle: "High-voltage live rap showcase opening for cricket & entertainment icon Chris Gayle at Virginia Mall, Whitefield.",
    location: "Virginia Mall, Bangalore",
    venueDetail: "Virginia Mall, Whitefield Main Road, Bengaluru",
    date: "2019",
    fullDate: "2019 Special Event — Whitefield, Bengaluru",
    attendees: "5,000+",
    type: "Support",
    pullQuote: {
      text: "In a city where Royal Challengers Bangalore and Chris Gayle are religion, opening the stage for the 'Universe Boss' in Whitefield was pure electricity.",
      attribution: "Show Archive — Virginia Mall, Bengaluru (2019)"
    },
    story: [
      "Few international figures command as much love in Bengaluru as West Indies cricket legend and 'Universe Boss' Chris Gayle, whose years in the city turned every public appearance into a massive festival.",
      "When 5,000+ fans packed Virginia Mall in Whitefield for a special live entertainment event featuring Chris Gayle, Loud Silence was brought in to ignite the stage as the opening live act.",
      "Delivering fast-paced, crowd-hyping verses to a roaring Whitefield atrium, the gig was one of the earliest large-crowd spectacles of Loud Silence's 2019 breakout year—setting the stage for his Red Bull Spotlight victory months later."
    ],
    lineup: [
      "Chris Gayle (Headline Guest)",
      "Loud Silence (Opening Live Act)"
    ],
    highlights: [
      { label: "Featured Icon", value: "Chris Gayle ('Universe Boss')" },
      { label: "Venue", value: "Virginia Mall, Whitefield, Bengaluru" },
      { label: "Attendance", value: "5,000+ Crowd" },
      { label: "Year", value: "2019" }
    ],
    media: [
      {
        type: "placeholder",
        caption: "Virginia Mall, Whitefield, Bengaluru — Opening live set for Chris Gayle (5,000+ crowd).",
        tag: "EVENT ARCHIVE"
      },
      {
        type: "image",
        src: "/Loud_silence.jpg",
        caption: "Loud Silence — 2019 breakout stage run across Bengaluru.",
        tag: "ARTIST PORTRAIT"
      }
    ],
    sources: [
      {
        label: "Artist Performance Archive",
        publication: "@thereal_loudsilence",
        url: "https://www.instagram.com/thereal_loudsilence/",
        snippet: "Archived live credit from Virginia Mall, Whitefield, Bengaluru."
      }
    ]
  }
];

export function getShowBySlug(slug: string): ShowDossier | undefined {
  return showsData.find((show) => show.slug === slug);
}

export function getAdjacentShows(slug: string): {
  prev: ShowDossier | null;
  next: ShowDossier | null;
} {
  const index = showsData.findIndex((show) => show.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? showsData[index - 1] : null,
    next: index < showsData.length - 1 ? showsData[index + 1] : null
  };
}
