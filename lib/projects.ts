// Project / case-study pages live at app/projects/<slug>/page.tsx, one folder
// per project (same pattern as guides). Registering a project here wires it
// into the sitemap and into the "Recent project" box on its city page and its
// service page. No /projects index until there is more than one.
export type Project = {
  slug: string;
  title: string;
  summary: string;
  // Omit citySlug when the project is not tied to one named city; the page
  // then just does not appear in any location sidebar.
  citySlug?: string; // matches SERVICE_AREAS[].slug
  serviceSlug: string; // matches SERVICES[].slug
  // Extra service pages that should also list this project. The page itself
  // still targets serviceSlug; this only adds a card, so it does not compete.
  alsoServiceSlugs?: string[];
  // Omit both until real (or approved illustrative) images exist for the
  // project. Cards and sidebars render text-only when there is no image.
  image?: string;
  images?: string[];
};

export const PROJECTS: Project[] = [
  {
    slug: "garage-conversion-heights",
    title: "Garage Conversion in Houston Heights: A Guest Suite",
    summary:
      "A Heights two-car garage of about 600 square feet became a guest suite: a light rustic bedroom, a media room with a built-in entertainment system, and a full bathroom, all finished to match the rest of the house.",
    citySlug: "houston-heights",
    serviceSlug: "garage-conversion",
    image: "/images/project-heights-garage-2-media-room.jpg",
    images: [
      "/images/project-heights-garage-1-before.jpg",
      "/images/project-heights-garage-2-during.jpg",
      "/images/project-heights-garage-4-bedroom.jpg",
      "/images/project-heights-garage-2-media-room.jpg",
      "/images/project-heights-garage-3-bathroom.jpg",
    ],
  },
  {
    slug: "room-addition-case-study",
    title: "Adding a 380-Square-Foot Room to a 1970s Houston Home",
    summary:
      "A start-to-finish look at one ground-floor addition: evaluating the existing foundation, designing the tie-in so the seam does not crack later, and carrying it through permitting and construction.",
    serviceSlug: "home-additions",
    image: "/images/room-addition-case-study-5-completed-exterior.jpg",
    images: [
      "/images/room-addition-case-study-1-site-evaluation.jpg",
      "/images/room-addition-case-study-2-foundation-forms.jpg",
      "/images/room-addition-case-study-3-tie-in-detail.jpg",
      "/images/room-addition-case-study-4-framing.jpg",
      "/images/room-addition-case-study-5-completed-exterior.jpg",
      "/images/room-addition-case-study-6-engineering-letter.jpg",
    ],
  },
  {
    slug: "load-bearing-wall-removal-bellaire",
    title: "Removing Three Load-Bearing Walls in Bellaire",
    summary:
      "Three first-floor walls carrying the second floor came out to create one open living space. Demolition exposed a second floor that was already out of level, so it was corrected before the permanent beams went in.",
    citySlug: "bellaire",
    serviceSlug: "load-bearing-wall-removal",
    image: "/images/project-bellaire-open-plan-5-after.jpg",
    images: [
      "/images/project-bellaire-open-plan-1-before.jpg",
      "/images/project-bellaire-open-plan-2-shoring.jpg",
      "/images/project-bellaire-open-plan-3-level-check.jpg",
      "/images/project-bellaire-open-plan-4-correction.jpg",
      "/images/project-bellaire-open-plan-5-after.jpg",
    ],
  },
  {
    slug: "second-story-addition-katy",
    title: "Second Story Addition in Katy: A Farmhouse Primary Suite",
    summary:
      "A full second floor over a one-story Katy home: primary bedroom with tall windows, a two-person grey tile shower bath, and a walk-in closet built around the owner's collection. About 500 sq ft, four months, family stayed in the house.",
    citySlug: "katy",
    serviceSlug: "second-story-addition",
    image: "/images/project-katy-second-story-1-exterior.jpg",
    images: [
      "/images/project-katy-second-story-1-exterior.jpg",
      "/images/project-katy-second-story-2-bedroom.jpg",
      "/images/project-katy-second-story-3-bathroom.jpg",
      "/images/project-katy-second-story-4-closet.jpg",
    ],
  },
  {
    // Written from the owner's own public account of the work. The images are
    // renderings of what he described, labelled as such on the page, because
    // the real photographs are his and posting them needs his permission.
    slug: "room-addition-houston-townhome",
    title: "Adding 1,000 Square Feet Inside a Houston Townhome",
    summary:
      "A four-storey townhome that needed more room and had nowhere to expand. The space came from inside: an attic turned into a thousand square feet of living space, an art studio built over the stairs, a bathroom added, and a load-bearing wall replaced with a single beam.",
    serviceSlug: "home-additions",
    image: "/images/project-houston-townhome-1-attic.jpg",
    images: [
      "/images/project-houston-townhome-1-attic.jpg",
      "/images/project-houston-townhome-2-art-studio.jpg",
      "/images/project-houston-townhome-3-shower.jpg",
      "/images/project-houston-townhome-4-beam.jpg",
    ],
  },
  {
    // The first project on the site documented from real photographs of the
    // finished work rather than renderings, which is why its page carries no
    // "Illustrative rendering" note under the images.
    slug: "bedroom-bathroom-addition-houston",
    title: "A Bedroom and Bathroom Added to a Hunters Creek Village Home",
    summary:
      "An addition that put a new bedroom and a full bathroom onto an existing house. The bathroom is where the work shows: a freestanding tub in an arched alcove, a chevron feature wall, and a geometric mosaic floor that only stays tight if the slab under it does not move.",
    citySlug: "hunters-creek-village",
    serviceSlug: "home-additions",
    alsoServiceSlugs: ["bathroom-remodeling"],
    image: "/images/project-bedroom-bath-addition-1-tub-alcove.jpg",
    images: [
      "/images/project-bedroom-bath-addition-1-tub-alcove.jpg",
      "/images/project-bedroom-bath-addition-2-shower.jpg",
      "/images/project-bedroom-bath-addition-3-arch.jpg",
      "/images/project-bedroom-bath-addition-4-floor-drain.jpg",
      "/images/project-bedroom-bath-addition-5-tub-window.jpg",
      "/images/project-bedroom-bath-addition-8-tub-alcove-front.jpg",
      "/images/project-bedroom-bath-addition-7-shower-bench.jpg",
      "/images/project-bedroom-bath-addition-6-arch-template.jpg",
    ],
  },
  {
    // Real photographs. The owners brought the idea; price, short job and two
    // referrals come from Levi via Guy (2026-11-27). No size, cost or date given.
    slug: "horizontal-shower-houston",
    title: "A Horizontal Shower in Houston",
    summary:
      "The owners wanted a shower they could lie down in. Five rain heads hang over a curved tiled lounger, with a pebble floor and frameless glass. It cost less than they expected, and they have already sent two more families.",
    serviceSlug: "bathroom-remodeling",
    image: "/images/project-horizontal-shower-1-finished.jpg",
    images: [
      "/images/project-horizontal-shower-1-finished.jpg",
      "/images/project-horizontal-shower-4-rain-heads-overhead.jpg",
      "/images/project-horizontal-shower-3-lounger-from-above.jpg",
      "/images/project-horizontal-shower-8-niche.jpg",
    ],
  },
];
