import Img from "@/components/Img";
import Link from "next/link";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CTASection from "@/components/CTASection";
import Breadcrumbs from "@/components/Breadcrumbs";
import CostEstimatorCTA from "@/components/CostEstimatorCTA";
import { BUSINESS } from "@/lib/business";

// Two-week experiment (Guy, 2026-12-17): one city + service page aimed at
// "room addition sugar land". /locations/sugar-land ranked 13.5 for it.
// The head term "home additions" stays with /services/home-additions.
export const metadata: Metadata = {
  title: "Room Additions in Sugar Land, TX",
  description: `Planning a room addition in Sugar Land? How lot lines, the HOA and the slab shape the plan, from a firm that engineers and builds it. Call ${BUSINESS.phone}.`,
  openGraph: {
    url: `${BUSINESS.siteUrl}/locations/sugar-land/room-additions`,
    images: [{ url: "/images/room-addition-case-study-5-completed-exterior.jpg", width: 1600, height: 900 }],
  },
};

const faqs = [
  {
    q: "Do I need a permit for a room addition in Sugar Land?",
    a: "Yes. The City of Sugar Land requires a building permit, and an addition that touches the foundation and framing needs structural drawings. If your neighborhood has an HOA, its architectural review is a separate approval.",
  },
  {
    q: "How close to the property line can I build?",
    a: "It depends on the lot. The survey and the recorded plat show the building lines and the easements, and your deed restrictions can be stricter than the city. Find the survey from your closing papers before you settle on a size.",
  },
  {
    q: "Can I turn my covered patio into a room?",
    a: "Sometimes the roof can stay, but the patio slab usually cannot be treated as a house foundation. It was poured to hold furniture, not walls. We check its thickness, its reinforcement and what is under it before deciding whether it can be used or has to be replaced.",
  },
  {
    q: "Can we live in the house during the work?",
    a: "Usually, for a room on the back. Most of the work happens outside the existing walls, and the opening into the house is made near the end. The days when the opening is cut and the utilities are connected are the disruptive ones.",
  },
];

const link = "text-[#0B1F3A] underline hover:no-underline";
const h2 = "mt-10 mb-4 text-xl font-bold text-[#0B1F3A]";

export default function SugarLandRoomAdditionsPage() {
  const faqJson = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const serviceJson = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Room Additions in Sugar Land, TX",
    serviceType: "Room addition",
    url: `${BUSINESS.siteUrl}/locations/sugar-land/room-additions`,
    image: `${BUSINESS.siteUrl}/images/room-addition-case-study-5-completed-exterior.jpg`,
    areaServed: { "@type": "City", name: "Sugar Land, TX" },
    provider: { "@type": "GeneralContractor", name: BUSINESS.name, telephone: BUSINESS.phone, url: BUSINESS.siteUrl },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJson) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJson) }} />
      <PageHero
        eyebrow="Sugar Land, TX"
        title="Room Additions in Sugar Land"
        subtitle="A bedroom for a parent, a bigger family room, a primary suite downstairs. We engineer the addition and build it, and we start with what your lot, your HOA and your slab allow."
        ctaLabel="Estimate the Cost of Your Room Addition"
      />

      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Service Areas", href: "/locations" },
          { name: "Sugar Land, TX", href: "/locations/sugar-land" },
        ]}
        current="Room Additions in Sugar Land"
      />

      <section className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="md:col-span-2 text-slate-700 leading-relaxed">
            <Img
              src="/images/room-addition-case-study-5-completed-exterior.jpg"
              srcSet="/images/room-addition-case-study-5-completed-exterior-800.jpg 800w, /images/room-addition-case-study-5-completed-exterior.jpg 1600w"
              sizes="(min-width: 768px) 66vw, 100vw"
              alt="A finished ground-floor room addition on the back of a brick house"
              fetchPriority="high"
              className="mb-8 h-[280px] w-full rounded-sm object-cover sm:h-[400px]"
            />

            <h2 className="mt-0 mb-4 text-xl font-bold text-[#0B1F3A]">Start with the survey, not the floor plan</h2>
            <p className="mb-5">
              The size of a room addition in Sugar Land is often decided by a drawing you already own. The survey from
              your closing shows the building lines and the easements, and on many lots here a utility easement runs
              along the back fence. Nothing with a foundation goes inside it. What is left between that line and the back
              of the house is the space you have to work with.
            </p>
            <p className="mb-5">
              Measure it before you fall in love with a plan. If the back is too shallow, there may be room on the side,
              or an inside corner of an L-shaped house that can be filled in. A corner like that already has two walls,
              so the new room needs less foundation and less roof.
            </p>

            <h2 className={h2}>Which room, and where it connects</h2>
            <p className="mb-5">
              The connection to the house matters as much as the room. A family room can open straight off the kitchen. A
              bedroom for a parent needs a hallway or a door that does not pass through someone else&rsquo;s room, and it
              works best near an existing bathroom, because the drain lines are already there.
            </p>
            <p className="mb-5">
              Where the new room opens into the old one, the back wall of the house has to be cut. That wall usually holds
              up part of the roof, so the opening needs a beam, and the posts at each end of the beam need something solid
              under them. It is the same work as{" "}
              <Link href="/services/load-bearing-wall-removal" className={link}>
                removing a load-bearing wall
              </Link>
              , and we design it together with the addition.
            </p>

            <h2 className={h2}>Tying the new slab to the old one</h2>
            <p className="mb-5">
              Your house has had years to settle into Fort Bend clay. The new part has not. If the two are simply poured
              side by side, they move at different speeds, and the crack shows up right where the rooms meet. We check how
              level the existing slab is, find out whether it has post-tension cables before anyone drills into it, and
              design the new foundation and the connection for that house.
            </p>
            <Img
              src="/images/room-addition-case-study-3-tie-in-detail.jpg"
              srcSet="/images/room-addition-case-study-3-tie-in-detail-800.jpg 800w, /images/room-addition-case-study-3-tie-in-detail.jpg 1600w"
              sizes="(min-width: 768px) 66vw, 100vw"
              alt="Steel reinforcement connecting a new addition foundation to the existing slab"
              loading="lazy"
              className="mb-2 h-[280px] w-full rounded-sm object-cover sm:h-[400px]"
            />
            <p className="mb-6 text-sm text-slate-500">
              The connection between an existing slab and a new one. See the whole job in our{" "}
              <Link href="/projects/room-addition-case-study" className={link}>
                room addition case study
              </Link>
              .
            </p>

            <h2 className={h2}>Getting through the HOA and the city</h2>
            <p className="mb-5">
              Most of Sugar Land&rsquo;s planned communities review exterior changes, and the city reviews the structure.
              They ask for different things. The HOA looks at brick, roof pitch, window style and what the neighbors will
              see. The city looks at the foundation, the framing and the setbacks.
            </p>
            <p className="mb-5">
              Take a sketch with the materials to the HOA first. Once the outside is agreed, the structural drawings are
              finished to match and go to the city. Doing it the other way around can mean paying for drawings twice. Our
              guide to{" "}
              <Link href="/guides/houston-addition-permits" className={link}>
                addition permits around Houston
              </Link>{" "}
              explains what each office reviews.
            </p>

            <h2 className={h2}>If the lot has no room left</h2>
            <p className="mb-5">
              Some lots are simply full, especially with a pool or a lake behind the house. Then the space has to come
              from above, and many two-story houses here have a one-story section that can take a room on top. That is a
              bigger structural job, and we explain it on our page about{" "}
              <Link href="/services/second-story-addition" className={link}>
                second story additions
              </Link>
              .
            </p>

            <h2 className={h2}>What we do, from the first visit to the last inspection</h2>
            <p className="mb-5">
              We look at the house and the survey, tell you what fits, and engineer it. Then the same company builds it:
              foundation, framing, roof, and the finish work inside. If you are still comparing options, our page on{" "}
              <Link href="/services/home-additions" className={link}>
                home additions in Houston
              </Link>{" "}
              covers every type we build. For the soil, the neighborhoods and the other work we do nearby, see{" "}
              <Link href="/locations/sugar-land" className={link}>
                our Sugar Land page
              </Link>
              .
            </p>

            <CostEstimatorCTA label="Estimate the Cost of Your Room Addition" className="mb-8 flex w-full py-4" />

            <h2 className={h2}>Questions Sugar Land homeowners ask</h2>
            <div className="space-y-6">
              {faqs.map((f) => (
                <div key={f.q}>
                  <h3 className="font-semibold text-slate-800">{f.q}</h3>
                  <p className="mt-2">{f.a}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="rounded-sm border border-slate-200 p-5">
              <div className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Talk to us</div>
              <p className="mt-3 text-sm text-slate-700">
                Have the survey and a few photos of the back of the house ready, and we can tell you a lot on the first
                call.
              </p>
              <a
                href={BUSINESS.phoneHref}
                className="mt-4 block rounded-sm bg-[#EA580C] px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-[#c94b0a]"
              >
                Call {BUSINESS.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        heading="Find out what fits on your lot"
        subheading="Call now or request a callback and we'll get back to you the same business day."
      />
    </>
  );
}
