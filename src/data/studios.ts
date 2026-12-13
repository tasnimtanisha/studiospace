export type StudioCategory =
  | "Podcast"
  | "Photography"
  | "Sound Stage"
  | "Music"
  | "Live Stream";

export type Studio = {
  id: string;
  title: string;
  category: StudioCategory;
  location: string;
  rating: number;
  reviewCount: number;
  capacity: number;
  hourlyRate: number;
  image: string;
  description: string;
  amenities: string[];
};

export const studios: Studio[] = [
  {
    id: "frequency-room",
    title: "The Frequency Room",
    category: "Podcast",
    location: "Gulshan 1, Dhaka",
    rating: 4.9,
    reviewCount: 128,
    capacity: 4,
    hourlyRate: 2800,
    image: "/images/img-1.jpeg",
    description:
      "A broadcast-grade podcast suite with four Shure SM7B mics, full acoustic treatment, and a multi-camera setup built for video-first shows and branded interviews.",
    amenities: [
      "4× Shure SM7B microphones",
      "Multi-camera video setup",
      "Acoustic-treated broadcast room",
      "Producer on site",
      "Live headphone monitoring",
      "Same-day episode export",
    ],
  },
  {
    id: "chatterbox-studio",
    title: "Chatterbox Studio",
    category: "Podcast",
    location: "Banani, Dhaka",
    rating: 4.8,
    reviewCount: 104,
    capacity: 3,
    hourlyRate: 2400,
    image: "/images/img-7.jpeg",
    description:
      "A warm two-host podcast room with timber slat walls, Rode Procaster mics, and a dual-camera rig for clips that are ready to publish the same day.",
    amenities: [
      "2× Rode Procaster microphones",
      "Dual-camera video recording",
      "Acoustic foam and bass traps",
      "Live headphone monitoring",
      "Same-day raw file delivery",
      "Remote guest line-in",
    ],
  },
  {
    id: "quiet-hour-podcast-suite",
    title: "The Quiet Hour Podcast Suite",
    category: "Podcast",
    location: "Dhanmondi, Dhaka",
    rating: 4.7,
    reviewCount: 63,
    capacity: 2,
    hourlyRate: 1800,
    image: "/images/img-12.jpeg",
    description:
      "A compact solo and duo podcast booth with a Neumann U87, soundproofed walls, and a simple one-button record setup for first-time hosts and quick pickups.",
    amenities: [
      "Neumann U87 microphone",
      "Fully soundproofed booth",
      "One-button recording setup",
      "Headphone monitoring",
      "Remote guest line-in",
      "Podcast editing add-on",
    ],
  },
  {
    id: "aperture-daylight-loft",
    title: "Aperture Daylight Loft",
    category: "Photography",
    location: "Dhanmondi, Dhaka",
    rating: 4.8,
    reviewCount: 96,
    capacity: 8,
    hourlyRate: 4500,
    image: "/images/img-2.jpeg",
    description:
      "A sun-drenched photography loft with a 3.6m cyclorama, full strobe kit, and a private styling corner for editorial, portrait, and product shoots.",
    amenities: [
      "3.6m white cyclorama",
      "Full strobe lighting kit",
      "Private styling and makeup corner",
      "Natural light with blackout blinds",
      "Tethering station and fast Wi-Fi",
      "Grip and reflector kit",
    ],
  },
  {
    id: "lumen-studio-cyclorama",
    title: "Lumen Studio & Cyclorama",
    category: "Photography",
    location: "Banani, Dhaka",
    rating: 4.9,
    reviewCount: 132,
    capacity: 10,
    hourlyRate: 5200,
    image: "/images/img-8.jpeg",
    description:
      "A bright editorial studio built around a 4m infinity cove, Profoto strobes, and a moveable prop wall for fashion campaigns and clean e-commerce sets.",
    amenities: [
      "4m infinity cove",
      "Profoto strobe kit",
      "Moveable prop wall",
      "Makeup and changing room",
      "High-speed tethering",
      "Grip and reflector kit",
    ],
  },
  {
    id: "prism-product-studio",
    title: "Prism Product Studio",
    category: "Photography",
    location: "Mirpur, Dhaka",
    rating: 4.6,
    reviewCount: 81,
    capacity: 6,
    hourlyRate: 3800,
    image: "/images/img-13.jpeg",
    description:
      "A tidy product photography bay with a rotating table, softbox array, and macro rail for marketplace catalogues and close-up detail shots.",
    amenities: [
      "Motorised rotating table",
      "Softbox and strip light array",
      "Macro focusing rail",
      "Seamless paper backdrop",
      "Tethered editing station",
      "Product styling props",
    ],
  },
  {
    id: "northlight-sound-stage",
    title: "Northlight Sound Stage",
    category: "Sound Stage",
    location: "Tejgaon, Dhaka",
    rating: 4.9,
    reviewCount: 74,
    capacity: 25,
    hourlyRate: 7500,
    image: "/images/img-3.jpeg",
    description:
      "A 2,400 sq ft sound stage with 14 ft ceilings, rigging points, and a dedicated load-in ramp for film, TVC, and music video productions.",
    amenities: [
      "2,400 sq ft stage with 14 ft ceilings",
      "Rigging points and heavy power",
      "Dedicated load-in ramp",
      "Green room and makeup area",
      "High-speed Wi-Fi",
      "Freight elevator access",
    ],
  },
  {
    id: "backlot-12-production-stage",
    title: "Backlot 12 Production Stage",
    category: "Sound Stage",
    location: "Kawran Bazar, Dhaka",
    rating: 4.8,
    reviewCount: 68,
    capacity: 40,
    hourlyRate: 6800,
    image: "/images/img-9.jpeg",
    description:
      "A 3,000 sq ft blackout stage with a pre-lit set corner, overhead rigging, and a separate production office for commercials and indie film shoots.",
    amenities: [
      "3,000 sq ft blackout stage",
      "Pre-lit set corner",
      "Overhead rigging grid",
      "Production office and green room",
      "Heavy-duty power drops",
      "Vehicle load-in bay",
    ],
  },
  {
    id: "meridian-film-stage",
    title: "Meridian Film Stage",
    category: "Sound Stage",
    location: "Uttara, Dhaka",
    rating: 4.9,
    reviewCount: 92,
    capacity: 30,
    hourlyRate: 7200,
    image: "/images/img-4.jpeg",
    description:
      "A clean 2,800 sq ft cyclorama stage with 16 ft ceilings, silent air conditioning, and a loading dock for larger crews and vehicle shots.",
    amenities: [
      "2,800 sq ft cyclorama stage",
      "16 ft silent ceiling",
      "Silent air conditioning",
      "Loading dock access",
      "Hair and makeup suite",
      "Camera prep room",
    ],
  },
  {
    id: "velvet-wave-vocal-booth",
    title: "Velvet Wave Vocal Booth",
    category: "Music",
    location: "Banani, Dhaka",
    rating: 4.7,
    reviewCount: 61,
    capacity: 3,
    hourlyRate: 1800,
    image: "/images/img-5.jpeg",
    description:
      "An intimate, fully treated vocal booth with a Neumann TLM 103, Apollo interface, and an engineer on request for fast, focused sessions.",
    amenities: [
      "Neumann TLM 103 microphone",
      "Apollo audio interface",
      "Fully treated vocal booth",
      "Engineer available on request",
      "Headphone monitoring",
      "Same-day rough mix",
    ],
  },
  {
    id: "house-of-resonance",
    title: "House of Resonance",
    category: "Music",
    location: "Uttara Sector 7, Dhaka",
    rating: 4.6,
    reviewCount: 53,
    capacity: 12,
    hourlyRate: 4800,
    image: "/images/img-10.jpeg",
    description:
      "A warm, wood-lined recording room for full bands, featuring a live drum room, a vintage amp collection, and a Pro Tools HDX control room.",
    amenities: [
      "Live drum room",
      "Vintage amp collection",
      "Pro Tools HDX control room",
      "Wood-lined live room",
      "Outboard gear and console",
      "Lounge and kitchenette",
    ],
  },
  {
    id: "ember-room-live-sessions",
    title: "Ember Room Live Sessions",
    category: "Music",
    location: "Lalmatia, Dhaka",
    rating: 4.7,
    reviewCount: 47,
    capacity: 8,
    hourlyRate: 3600,
    image: "/images/img-14.jpeg",
    description:
      "An intimate live room with a baby grand piano, vintage Fender amps, and a compact console for stripped-back sessions, rehearsals, and live takes.",
    amenities: [
      "Baby grand piano",
      "Vintage Fender amps",
      "Compact mixing console",
      "Drum kit and percussion",
      "Isolation booth for vocals",
      "Session engineer on request",
    ],
  },
  {
    id: "streamline-creator-lab",
    title: "Streamline Creator Lab",
    category: "Live Stream",
    location: "Bashundhara R/A, Dhaka",
    rating: 4.8,
    reviewCount: 89,
    capacity: 6,
    hourlyRate: 3500,
    image: "/images/img-6.jpeg",
    description:
      "A plug-and-play live streaming studio with three-camera switching, RGB lighting, and 1 Gbps upload for multi-platform broadcasts and product launches.",
    amenities: [
      "Three-camera live switching",
      "RGB studio lighting",
      "1 Gbps upload connection",
      "Multi-platform streaming setup",
      "Stream operator on site",
      "Backup power and bonding",
    ],
  },
  {
    id: "pixelwave-broadcast-hub",
    title: "Pixelwave Broadcast Hub",
    category: "Live Stream",
    location: "Gulshan 2, Dhaka",
    rating: 4.9,
    reviewCount: 76,
    capacity: 8,
    hourlyRate: 4200,
    image: "/images/img-11.jpeg",
    description:
      "A control-room style streaming space with four-camera switching, a green-screen wall, and redundant fibre lines for webinars, launches, and live panels.",
    amenities: [
      "Four-camera live switching",
      "Green-screen and LED wall",
      "Redundant fibre internet",
      "Stream engineer on site",
      "Recording and clip export",
      "Pre-show tech rehearsal",
    ],
  },
  {
    id: "livewire-streaming-studio",
    title: "Livewire Streaming Studio",
    category: "Live Stream",
    location: "Mirpur, Dhaka",
    rating: 4.7,
    reviewCount: 64,
    capacity: 5,
    hourlyRate: 3000,
    image: "/images/img-15.jpeg",
    description:
      "A creator-friendly streaming room with neon accent lighting, a podcast desk, and pre-built scenes for YouTube, Twitch, and Facebook Live.",
    amenities: [
      "Pre-built stream scenes",
      "Neon and key lighting",
      "Podcast desk and mics",
      "Gigabit upload connection",
      "Chat moderator display",
      "Backup 4G bonding",
    ],
  },
];

export const studiosData = studios;
