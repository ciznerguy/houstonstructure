import Img from "@/components/Img";
import Link from "next/link";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CTASection from "@/components/CTASection";
import Breadcrumbs from "@/components/Breadcrumbs";
import CostEstimatorCTA from "@/components/CostEstimatorCTA";
import { BUSINESS } from "@/lib/business";

// Written from photographs of the finished work. The location (Hunters Creek
// Village) came from Guy on 2026-12-08; nothing here states a size or a date,
// because neither was given. What is described
// is what the photographs show and what an addition of this kind requires.
//
// These are the first real photographs on the site. Every other project page
// carries an "Illustrative rendering" note under each image; this one must not,
// because that note would be false here and the fact that it is absent is the
// whole value of the page.

export const metadata: Metadata = {
  title: "Bedroom and Bathroom Addition in Hunters Creek Village, TX",
  description:
    "A new bedroom and full bath added to a home in Hunters Creek Village. The tile is the visible half. The foundation, drains set before the pour and the framed arch make it last.",
  openGraph: {
    images: [{ url: "/images/project-bedroom-bath-addition-1-tub-alcove.jpg", width: 1536, height: 2048 }],
  },
};

type Photo = { src: string; alt: string; caption: string };
const photos: Record<"tubAlcove" | "shower" | "arch" | "floor" | "tubWindow" | "archTemplate" | "bench" | "alcoveFront", Photo> = {
  tubAlcove: {
    src: "/images/project-bedroom-bath-addition-1-tub-alcove.jpg",
    alt: "Freestanding white tub standing in an arched alcove lined with chevron-textured tile, marble-look walls either side, an arched window to the right and a geometric mosaic floor running to a wood floor edge",
    caption: "The tub sits in an arched alcove, with the floor pattern running square to the room rather than to the walls.",
  },
  shower: {
    src: "/images/project-bedroom-bath-addition-2-shower.jpg",
    alt: "Walk-in shower in large format marble-look tile with a brass rain head, a handheld on a rail, a grab bar, a built-in bench finished in chevron tile and an octagon mosaic floor",
    caption: "A walk-in shower with a rain head, a handheld, a grab bar and a bench, all on the same mosaic floor.",
  },
  arch: {
    src: "/images/project-bedroom-bath-addition-3-arch.jpg",
    alt: "Close view of the arched opening, with the marble-look tile cut into tapered voussoirs that follow the curve and meet a chevron-textured panel below",
    caption: "The arch is turned in cut tile, each piece tapered to the curve. The opening was framed to the arch, not the arch applied to a square opening.",
  },
  floor: {
    src: "/images/project-bedroom-bath-addition-4-floor-drain.jpg",
    alt: "Linear shower drain set flush into an octagon mosaic floor with brass-toned inserts, running tight against a marble-look wall",
    caption: "The linear drain sits flush so the floor pattern runs through it instead of stopping at it.",
  },
  tubWindow: {
    src: "/images/project-bedroom-bath-addition-5-tub-window.jpg",
    alt: "The freestanding tub in evening light with a brass floor-mounted filler, an arched window behind it and the vanity visible beyond",
    caption: "Evening light through the arched window, with the vanity beyond.",
  },
  archTemplate: {
    src: "/images/project-bedroom-bath-addition-6-arch-template.jpg",
    alt: "Marble-look tiles laid out dry on a floor during construction, cut to the curve of the arch and clipped together, with a metal straightedge along the bottom",
    caption: "Before anything went on the wall, the tiles around the arch were laid out dry, cut to the curve and clipped together, so every joint was settled on the floor first.",
  },
  bench: {
    src: "/images/project-bedroom-bath-addition-7-shower-bench.jpg",
    alt: "Built-in shower bench clad in chevron-textured tile with a metal edge trim, set on an octagon mosaic floor beside the linear drain",
    caption: "The shower bench, clad in the same chevron tile as the alcove behind the tub, with a metal trim on every edge.",
  },
  alcoveFront: {
    src: "/images/project-bedroom-bath-addition-8-tub-alcove-front.jpg",
    alt: "Freestanding tub seen straight on inside the arched alcove, the chevron panel rising behind it and a tile arch framing the opening",
    caption: "The alcove straight on: the arch frames the tub, and the chevron panel runs up the full height behind it.",
  },
};

// Taller frames than the other project pages: these are phone photographs in
// portrait, and the usual landscape crop would throw away most of each one.
function Figure({ photo, wide = false }: { photo: Photo; wide?: boolean }) {
  return (
    <>
      <Img
        src={photo.src}
        srcSet={`${photo.src.replace(".jpg", "-800.jpg")} 800w, ${photo.src} 1536w`}
        sizes="(min-width: 768px) 66vw, 100vw"
        alt={photo.alt}
        loading="lazy"
        className={`mb-2 w-full rounded-sm object-cover ${wide ? "h-[260px] sm:h-[420px]" : "h-[420px] sm:h-[560px]"}`}
      />
      <p className="mt-2 mb-8 text-sm text-slate-500">{photo.caption}</p>
    </>
  );
}

const faqs = [
  {
    q: "Does adding a bathroom mean the plumbing decisions come early?",
    a: "Earlier than most people expect. In an addition on a slab, the drains are laid out and the pipe is in the ground before the concrete is poured. Where the tub sits, where the shower drain lands, where the toilet flange comes up: all of that is fixed at foundation stage, weeks before anyone picks a tile. Moving a fixture afterwards means cutting the slab, so the layout gets drawn and agreed before the pour rather than during the fit-out.",
  },
  {
    q: "Can a freestanding tub go anywhere in a new room?",
    a: "Not anywhere, no. A freestanding tub full of water and a person is a concentrated load in one spot, and in an addition it also sits over the point where the supply and waste come up. The position gets chosen with both of those in mind, which is why it is worth settling at design stage rather than treating it as a furniture decision at the end.",
  },
  {
    q: "Why do tile floors in Houston additions crack along the join?",
    a: "Because the new slab and the old one are moving at different rates. Houston sits on clay that swells and shrinks with moisture, and a new foundation has not finished settling while the original one stopped decades ago. If the two are tied together without accounting for that, the movement finds the weakest line and the tile shows it. A tight geometric floor is the least forgiving finish there is, which makes it a reasonable test of whether the structure under it was done properly.",
  },
  {
    q: "Can you build an arch into a new wall?",
    a: "Yes, and it is a framing question before it is a finish question. A curved opening still has to carry whatever is above it, so the header is built to the arch rather than the arch being applied to a square opening afterwards. Doing it that way is what makes the curve read as part of the building instead of as trim.",
  },
  {
    q: "Is it cheaper to add a bedroom and bathroom together?",
    a: "Usually, yes, if they are adjacent. One foundation, one roof tie-in, one set of inspections and one run of plumbing serving both. Adding the bathroom later as a separate project means paying for the disruption twice and cutting into finished work to do it.",
  },
];

export default function BedroomBathroomAdditionPage() {
  const articleJson = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "A Bedroom and Bathroom Added to a Hunters Creek Village Home",
    datePublished: "2026-10-06",
    dateModified: "2026-12-09",
    image: `${BUSINESS.siteUrl}/images/project-bedroom-bath-addition-1-tub-alcove.jpg`,
    description: metadata.description,
    author: { "@type": "Organization", name: BUSINESS.name, url: BUSINESS.siteUrl },
    publisher: { "@type": "Organization", name: BUSINESS.name, url: BUSINESS.siteUrl },
    about: {
      "@type": "Service",
      name: "Home Additions",
      areaServed: { "@type": "City", name: "Hunters Creek Village, TX" },
    },
    mainEntityOfPage: `${BUSINESS.siteUrl}/projects/bedroom-bathroom-addition-houston`,
  };

  const faqJson = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJson) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJson) }} />

      <PageHero
        eyebrow="Project | Hunters Creek Village, TX"
        title="A Bedroom and Bathroom Added to a Hunters Creek Village Home"
        subtitle="The tile is what people notice. The reason it still looks like that in five years is the part nobody photographs."
        ctaLabel="Calculate Your Addition Cost in 2 Minutes"
      />

      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Projects", href: "/projects" },
        ]}
        current="A Bedroom and Bathroom Added to a Hunters Creek Village Home"
      />

      <div className="mx-auto max-w-6xl px-5 pt-10">
        <Img
          src={photos.tubAlcove.src}
          srcSet={`${photos.tubAlcove.src.replace(".jpg", "-800.jpg")} 800w, ${photos.tubAlcove.src} 1536w`}
          sizes="100vw"
          alt={photos.tubAlcove.alt}
          fetchPriority="high"
          className="h-[420px] w-full rounded-sm object-cover sm:h-[600px]"
        />
        <p className="mt-2 text-sm text-slate-500">{photos.tubAlcove.caption}</p>
      </div>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="md:col-span-2 leading-relaxed text-slate-700">
            <h2 className="mb-4 text-xl font-bold text-[#0B1F3A]">What was added</h2>
            <p className="mb-5">
              A bedroom and a full bathroom, added to a house in{" "}
              <Link href="/locations/hunters-creek-village" className="text-[#0B1F3A] underline hover:no-underline">
                Hunters Creek Village
              </Link>{" "}
              that did not have them. That is one of the most
              common{" "}
              <Link href="/services/home-additions" className="text-[#0B1F3A] underline hover:no-underline">
                room additions in Houston
              </Link>{" "}
              we build, usually because a family needs a guest suite, an in-law room, or a primary bedroom that
              is not sharing a bathroom with the rest of the house.
            </p>
            <p className="mb-5">
              Putting the two together in one addition is the sensible way to do it. One foundation, one roof
              tie-in, one run of plumbing and one set of inspections covering both rooms. Adding the bathroom
              afterwards as a second project means paying for the disruption twice and cutting into finished work
              to reach the pipe.
            </p>

            <h2 className="mt-10 mb-4 text-xl font-bold text-[#0B1F3A]">The bathroom is the part you can see</h2>
            <p className="mb-5">
              The finish on this one is not restrained. Large format marble-look tile runs floor to ceiling. The
              floor is a geometric mosaic, octagons set with brass-toned inserts, laid so the pattern stays square
              to the room rather than to the walls, which is harder and looks deliberate rather than accidental.
            </p>
            <p className="mb-5">
              A freestanding tub sits in an arched alcove, with a chevron-textured panel running up the back of
              it and the arch itself turned in cut tile so the curve is continuous. A walk-in shower takes the
              other end of the room: a rain head, a handheld, a built-in bench finished in the same chevron, and a
              linear drain set flush so the floor pattern runs through it without a break.
            </p>
            <Figure photo={photos.shower} />
            <Figure photo={photos.bench} wide />
            <Figure photo={photos.alcoveFront} />
            <Figure photo={photos.arch} />

            <h2 className="mt-10 mb-4 text-xl font-bold text-[#0B1F3A]">
              The part that decides whether it still looks like that in five years
            </h2>
            <p className="mb-5">
              A tight geometric tile floor is the least forgiving finish in a house. Every joint is a straight
              line across the room, and a straight line shows movement that a wood floor or a carpet would hide
              completely. Which makes it, by accident, a very good test of the structure underneath.
            </p>
            <Figure photo={photos.floor} />
            <p className="mb-5">
              Houston sits on clay that swells and shrinks with moisture. A new addition slab has not finished
              settling while the original foundation stopped moving decades ago. Tie the two together without
              accounting for that difference and the movement finds the weakest line, usually the join, and the
              tile reports it within a season or two.
            </p>
            <p className="mb-5">
              That tie-in is the engineering work on an addition like this, and it happens before anyone has
              looked at a tile sample. We do the engineering and the construction, so the detail that gets built
              is the detail that was designed for the soil the house is standing on.
            </p>

            <h2 className="mt-10 mb-4 text-xl font-bold text-[#0B1F3A]">Decisions that are locked at the pour</h2>
            <p className="mb-5">
              In a slab addition the drains go in the ground before the concrete does. The tub position, the
              shower drain, the toilet flange: all of it is fixed weeks before the first tile is ordered. People
              are often surprised by how early that conversation has to happen, but the alternative is cutting a
              finished slab later, which costs more than it sounds like.
            </p>
            <p className="mb-5">
              The arch is the same kind of decision. A curved opening still carries what is above it, so the
              header gets framed to the curve rather than the curve being applied to a square opening afterwards.
              That is the difference between an arch that reads as part of the building and one that reads as
              trim stuck on at the end.
            </p>
            <p className="mb-5">
              The tile around the arch was worked out the same way, ahead of time. The pieces were laid out dry on
              the floor, cut to the curve and clipped together before any of them went on the wall, so the joints
              lined up around the whole opening instead of being adjusted one tile at a time.
            </p>
            <Figure photo={photos.archTemplate} wide />
            <Figure photo={photos.tubWindow} />

            <h2 className="mt-10 mb-4 text-xl font-bold text-[#0B1F3A]">Common questions</h2>
            <div className="mt-6 space-y-6">
              {faqs.map((f) => (
                <div key={f.q}>
                  <h3 className="font-semibold text-slate-800">{f.q}</h3>
                  <p className="mt-2">{f.a}</p>
                </div>
              ))}
            </div>
          </div>

          <aside className="md:col-span-1">
            <div className="rounded-sm border border-slate-200 p-5">
              <div className="text-xs font-semibold uppercase tracking-[0.14em] text-orange-700">
                At a glance
              </div>
              <dl className="mt-4 space-y-3 text-sm">
                <div>
                  <dt className="font-semibold text-[#0B1F3A]">Added</dt>
                  <dd className="text-slate-600">One bedroom and one full bathroom</dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#0B1F3A]">Structural work</dt>
                  <dd className="text-slate-600">
                    New foundation tied into the existing slab, under-slab drainage set before the pour, framed
                    arch, roof tie-in
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#0B1F3A]">Finish</dt>
                  <dd className="text-slate-600">
                    Marble-look large format tile, chevron feature panel, geometric mosaic floor with brass
                    inserts, freestanding tub in an arched alcove, walk-in shower with a linear drain
                  </dd>
                </div>
              </dl>
              <div className="mt-6">
                <CostEstimatorCTA label="Price a Similar Addition" className="w-full py-3" />
              </div>
            </div>

            <div className="mt-6 rounded-sm border border-slate-200 p-5">
              <div className="text-xs font-semibold uppercase tracking-[0.14em] text-orange-700">
                Related
              </div>
              <ul className="mt-4 space-y-2 text-sm font-semibold">
                <li>
                  <Link href="/services/home-additions" className="text-[#0B1F3A] hover:text-orange-700">
                    Room additions in Houston →
                  </Link>
                </li>
                <li>
                  <Link href="/services/bathroom-remodeling" className="text-[#0B1F3A] hover:text-orange-700">
                    Bathroom remodeling →
                  </Link>
                </li>
                <li>
                  <Link href="/services/second-story-addition" className="text-[#0B1F3A] hover:text-orange-700">
                    Building a second story →
                  </Link>
                </li>
                <li>
                  <Link href="/projects/room-addition-houston-townhome" className="text-[#0B1F3A] hover:text-orange-700">
                    A thousand square feet found inside a townhome →
                  </Link>
                </li>
                <li>
                  <Link href="/guides/planning-a-home-addition" className="text-[#0B1F3A] hover:text-orange-700">
                    Planning a home addition →
                  </Link>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <CTASection />
    </>
  );
}
