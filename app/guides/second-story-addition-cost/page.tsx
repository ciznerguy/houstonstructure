import Img from "@/components/Img";
import Link from "next/link";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CTASection from "@/components/CTASection";
import Breadcrumbs from "@/components/Breadcrumbs";
import CostEstimatorCTA from "@/components/CostEstimatorCTA";
import { BUSINESS } from "@/lib/business";

export const metadata: Metadata = {
  // Search Console, 28 days to 2026-10-03: this page carries 214 impressions
  // at position 13.7 while /services/second-story-addition gets under 20. The
  // queries reaching it are general ("houston second story addition",
  // "houston room addition second"), not cost questions, so the title was
  // answering something narrower than what people were actually asking.
  title: "Second Story Addition in Houston: What It Costs and What It Takes",
  description:
    "A second story addition in Houston runs roughly $125,000 to $430,000. See what drives the price, what the foundation must carry, and which permits apply.",
  openGraph: {
    images: [{ url: "/images/home-additions.jpg", width: 1600, height: 900 }],
  },
};

const faqs = [
  {
    q: "Why does a second-story addition cost more per square foot than building out?",
    a: "Building up means loading weight onto a foundation, walls, and framing that were likely only ever engineered for a single story. Before any framing goes up, that existing structure usually needs to be evaluated, and often reinforced, and that work isn't part of a simple per-square-foot number the way it is for a ground-floor addition with its own independent foundation.",
  },
  {
    q: "Can I get an accurate number without an engineer looking at my house first?",
    a: "You can get a realistic planning range, which is what our online tool gives you. An exact number needs an actual look at your foundation and framing, since two houses of the same size and age can need very different amounts of reinforcement depending on how they were originally built.",
  },
  {
    q: "Does the estimate include reinforcing my existing foundation if it needs it?",
    a: "The online estimate assumes typical reinforcement for a second-story addition based on the type you select. If your foundation turns out to need more extensive work than typical, that gets identified during the actual assessment and priced separately, before construction starts, not as a surprise mid-project.",
  },
  {
    q: "What adds the most to the cost: a bathroom, a kitchen, or HVAC work?",
    a: "A kitchen or kitchenette upstairs is usually the single biggest add, since it means running new plumbing and often a dedicated vent stack up through the existing house. HVAC comes next, particularly if your current system wasn't sized to also cool and heat a second floor. A bathroom is a meaningful add but typically smaller than either of those.",
  },
  {
    q: "How much does a typical second-story addition cost in Houston?",
    a: "For a straightforward bedroom or living space with no plumbing, we typically see somewhere in the neighborhood of $125,000 to $175,000 for a smaller addition at a builder-grade finish. Add a bathroom, HVAC extension, and a mid-range finish, and that range moves up toward $250,000 to $330,000. A larger second story with a kitchenette can run higher still. Our online tool walks through your specific scope and gives you a range based on those factors."
  },
  {
    q: "Should I call an engineer or a contractor first?",
    a: "The engineer, or a firm that has both under one roof. Whether your house can carry a second floor, and what it needs to get there, decides the design and most of the price. A contractor pricing before that question is answered is pricing a guess, and an architect drawing before it is answered may be drawing an upstairs the house can't hold.",
  },
  {
    q: "Can a 1950s or 1960s single-story Houston house take a second story?",
    a: "Often, but it has to be measured rather than assumed. Those slabs and footings were sized for one roof, and after sixty years on Houston clay some have moved and some haven't. We check the foundation's level, the footings and the bearing walls, then tell you whether it carries the new floor as built, with reinforcement, or not at a reasonable cost.",
  },
  {
    q: "Do I need a permit for a second-story addition around Houston?",
    a: "Inside the City of Houston and in cities like Pearland, Sugar Land and Katy, yes, and the city will want stamped structural drawings. In unincorporated areas, which covers much of Cypress, there is no city building permit, but floodplain rules, deed restrictions and HOA review still apply, and the structure still has to be engineered to be safe and to pass a buyer's inspection later.",
  },
  {
    q: "Is a second floor addition the same as a second story addition?",
    a: "Yes. Both mean building a new floor on top of an existing house, either over the whole footprint or over one part of it, such as a wing or the garage. People also call it a second story room addition or a two story addition. The cost ranges on this page apply to all of these, and so does the first step: checking whether the house below can carry the new floor.",
  },
  {
    q: "Who builds second-story additions in Houston?",
    a: "Usually one of two setups. Either a general contractor builds from drawings an architect and a separate engineer produced, or one firm handles the engineering and the construction together. We are the second kind: the same team checks what your house can carry, draws the structure, pulls the permit and builds the new floor. Whoever you hire, the structural check of the house below should come before anyone prices the job.",
  },
  {
    q: "How long does a second story addition take in Houston?",
    a: "From the first visit to moving upstairs, usually six to nine months. Roughly half of that is the structural check, design and approvals before construction starts. Construction itself commonly runs three to five months. Our guide to the second story addition timeline breaks it down step by step.",
  },
  {
    q: "Can we live in the house while the second story is built?",
    a: "Most families do, for most of the job. The days to plan around are when the roof is open over part of the house and when the stair is cut through to the new floor, and those are a few days rather than weeks. If the house below needs heavy reinforcement inside, that part can be harder to live through, and we tell you that before work starts.",
  },
  {
    q: "Will my HOA or deed restrictions allow a second story?",
    a: "Read them before anyone draws. Many Houston subdivisions limit building height or the number of stories, and some require architectural review of any exterior change. The city can issue a permit for an addition your deed restrictions prohibit, and the neighborhood can still enforce them. Master-planned communities in Katy, Sugar Land and Cypress usually have an HOA review on top of the city or county permit.",
  },
  {
    q: "Is it worth getting a callback if I'm still just exploring the idea?",
    a: "Yes. Most of the homeowners we talk to at this stage haven't committed to anything yet, they're trying to figure out if a second story is realistic for their specific house before they invest time in floor plans or contractor quotes. That's exactly the point where an engineer's perspective is most useful.",
  },
];

export default function SecondStoryAdditionCostGuidePage() {
  const faqJson = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  // 2026-12-06: date and publisher made explicit so the page reads as current
  // and owned. Update dateModified whenever the content changes.
  const articleJson = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Second Story Addition in Houston: What It Costs and What It Takes",
    datePublished: "2026-09-14",
    description: metadata.description,
    dateModified: "2026-12-17",
    image: `${BUSINESS.siteUrl}/images/second-story-addition-cost-4-completed.jpg`,
    author: { "@type": "Organization", name: BUSINESS.name, url: BUSINESS.siteUrl },
    publisher: { "@type": "Organization", name: BUSINESS.name, url: BUSINESS.siteUrl },
    about: { "@type": "Service", name: "Second story addition", areaServed: { "@type": "City", name: "Houston, TX" } },
    mainEntityOfPage: `${BUSINESS.siteUrl}/guides/second-story-addition-cost`,
  };

  const toc = [
    ["cost", "What a second story addition costs"],
    ["worth-it", "Is it worth it in Houston?"],
    ["areas", "Building up in different parts of Houston"],
    ["hiring", "Hiring for a second story addition"],
    ["steps", "The steps, first visit to move-in"],
    ["questions", "Questions we hear often"],
  ];
  const link = "text-[#0B1F3A] underline hover:no-underline";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJson) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJson) }}
      />
      <PageHero
        eyebrow="Guide · Updated December 2026"
        title="Second Story Addition in Houston: What It Costs and What It Takes"
        subtitle="The honest answer is that it depends more on your existing foundation than on the floor plan you have in mind. Here's what actually drives the number, and what has to happen below before anything goes up."
        ctaLabel="Calculate Your Second-Story Addition Cost"
      />

      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Guides", href: "/guides" },
        ]}
        current="Second Story Addition in Houston: What It Costs and What It Takes"
      />

      <section className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="md:col-span-2 text-slate-700 leading-relaxed">
            {/* The short answer goes first: this is the page that ranks for
                "second story addition houston", and that reader wants a number.
                The range comes from the planning ranges further down this page. */}
            <p className="mb-5">
              A second story addition in Houston usually runs from about
              $125,000 for a small bedroom with no plumbing to around $430,000
              for a larger floor with a bathroom and kitchenette. Those are
              planning ranges. The number for your house depends on what the
              foundation and the walls below need before the new floor can go
              on.
            </p>
            <p className="mb-5">
              Building up instead of out is one of the most common ways
              Houston homeowners add space without touching a smaller lot
              or eating into a backyard. It&rsquo;s also one of the harder
              projects to price accurately from a floor plan alone, because
              the cost isn&rsquo;t just about the new square footage. It&rsquo;s
              about what your existing house was built to carry, and what it
              takes to get it ready to carry more.
            </p>
            {/* This page outranks the service page for the general query, so
                the link that hands a ready buyer onward has to sit near the
                top rather than at the bottom of a long guide. */}
            <p className="mb-5">
              If you already know you want to build up and you are looking for
              someone to do it, start with{" "}
              <Link
                href="/services/second-story-addition"
                className="text-[#0B1F3A] underline hover:no-underline"
              >
                how we build second stories
              </Link>
              . If you want to add a room without going up, the same questions
              apply to a{" "}
              <Link
                href="/services/home-additions"
                className="text-[#0B1F3A] underline hover:no-underline"
              >
                ground floor room addition
              </Link>
              , just with a new foundation rather than an existing one.
            </p>
            <p className="mb-5">
              If you&rsquo;ve gotten a few quotes already and noticed they
              don&rsquo;t agree with each other, that&rsquo;s usually why.
              A contractor pricing off the floor plan alone and one pricing
              after an actual structural evaluation can land on very
              different numbers for the same addition.
            </p>

            <nav aria-label="On this page" className="mb-8 rounded-sm border border-slate-200 bg-slate-50 p-5">
              <div className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">On this page</div>
              <ul className="mt-3 space-y-1.5 text-sm">
                {toc.map(([id, label]) => (
                  <li key={id}>
                    <a href={`#${id}`} className={link}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <h2 className="mt-10 mb-4 text-xl font-bold text-[#0B1F3A]">
              Why building up costs more than building out
            </h2>
            <p className="mb-5">
              A ground-floor addition gets its own foundation, engineered
              independently and tied into the existing one. A second-story
              addition doesn&rsquo;t get that luxury. It sits directly on top
              of walls, framing, and a foundation that were very likely
              designed decades ago for a single story, and that structure
              needs to be evaluated, and often reinforced, before it can
              safely carry a second one.
            </p>
            <p className="mb-5">
              That reinforcement work, additional piers, a wider footing,
              upgraded framing, isn&rsquo;t optional and it isn&rsquo;t
              something a generic per-square-foot number accounts for. It
              depends entirely on what your specific house was built with
              and how much of that capacity is already used up.
            </p>

            <Img
              src="/images/second-story-addition-cost-1-before.jpg"
              srcSet="/images/second-story-addition-cost-1-before-800.jpg 800w, /images/second-story-addition-cost-1-before.jpg 1600w"
              sizes="(min-width: 768px) 66vw, 100vw"
              alt="The existing single-story home before any work begins"
              className="mb-2 h-[320px] w-full rounded-sm object-cover sm:h-[420px]"
            />
            <p className="mt-2 mb-8 text-sm text-slate-500">
              The existing single-story home before any work begins.
            </p>

            <h2 className="mt-10 mb-4 text-xl font-bold text-[#0B1F3A]">
              Second floor addition or second story addition?
            </h2>
            <p className="mb-5">
              They are the same project under two names. Some homeowners call
              it a second floor addition, some a second story addition, and
              some only want to add a floor over the garage or one wing of the
              house. The engineering question does not change: can the
              foundation, footings and walls below carry the new floor, and
              what do they need if they cannot. A partial second floor over
              one wing is smaller, but it still needs the same check of what
              sits underneath it.
            </p>
            <p className="mb-5">
              You will also hear it called a second story room addition, or a
              two story addition when a one-story house is being turned into a
              two-story one. It is still the same job, and the price ranges
              below apply to all of them.
            </p>

            <h2 id="cost" className="mt-10 mb-4 scroll-mt-24 text-xl font-bold text-[#0B1F3A]">
              What a second-story addition typically costs
            </h2>
            <p className="mb-5">
              These are planning-stage ranges, not quotes, but they reflect
              what we actually see on projects in the Houston area:
            </p>
            <ul className="mb-5 list-disc space-y-2 pl-5">
              <li>
                <strong>A smaller bedroom or living space</strong>, no
                plumbing, builder-grade finish: roughly $125,000 to $175,000.
              </li>
              <li>
                <strong>A bedroom with a bathroom</strong>, HVAC extension,
                mid-range finish: roughly $250,000 to $330,000.
              </li>
              <li>
                <strong>A larger second story with a bathroom and
                kitchenette</strong>, mid-range finish: roughly $320,000 to
                $430,000.
              </li>
            </ul>
            <p className="mb-5">
              The gap between the low and high end of each range mostly
              comes down to finish level and exactly what your specific
              foundation needs. Our{" "}
              <Link href="/cost-estimator" className="text-[#0B1F3A] underline hover:no-underline">
                online cost estimator
              </Link>{" "}
              walks through the details of your project and narrows that
              range based on square footage, rooms included, and finish
              level.
            </p>

            <CostEstimatorCTA
              label="Calculate Your Second-Story Addition Cost"
              className="mb-8 flex w-full py-4"
            />

            <h2 id="worth-it" className="mt-10 mb-4 scroll-mt-24 text-xl font-bold text-[#0B1F3A]">
              Is a second story addition worth it in Houston?
            </h2>
            <p className="mb-5">
              The comparison most families are really making is between building up and moving to a bigger
              house. Moving has costs that never show up as square footage: selling usually takes 6 to 10
              percent of the sale price once the agent commissions and closing costs are paid, the purchase
              has its own closing costs, and the new mortgage is written at today&rsquo;s rate rather than the
              one you already have. Building up keeps the lot, the street, the school zone and the loan you
              have, and puts all of the money into the house itself.
            </p>
            <p className="mb-5">It tends to be worth it when:</p>
            <ul className="mb-5 list-disc space-y-2 pl-5">
              <li>You like where you live and the lot has no room to build out, which is common in the Heights, Bellaire, West U and the master-planned parts of Katy and Sugar Land.</li>
              <li>The structural check shows the house can carry a second floor as built or with modest reinforcement.</li>
              <li>The finished house will still fit the street, so the added square footage shows up in what the house is worth.</li>
            </ul>
            <p className="mb-5">It tends not to be worth it when:</p>
            <ul className="mb-5 list-disc space-y-2 pl-5">
              <li>The foundation needs major work before it can carry anything more, and that work eats a large share of the budget.</li>
              <li>Deed restrictions or the HOA limit the house to one story.</li>
              <li>The lot has room to build out, which usually costs less per square foot than going up.</li>
            </ul>
            <p className="mb-5">
              The structural check is what settles the first two, which is why it comes before plans and before
              a quote.
            </p>

            <h2 className="mt-10 mb-4 text-xl font-bold text-[#0B1F3A]">
              What actually goes into the number
            </h2>
            <ul className="mb-5 list-disc space-y-2 pl-5">
              <li>
                <strong>Shell and finish.</strong> Framing, roofing tie-in,
                exterior finish, and interior finish for the new space
                itself, scaled by finish level.
              </li>
              <li>
                <strong>Plumbing.</strong> A bathroom or kitchenette upstairs
                means new supply and drain lines routed up through the
                existing house, usually the single biggest add-on cost.
              </li>
              <li>
                <strong>HVAC and electrical.</strong> Most single-story
                Houston homes weren&rsquo;t built with enough HVAC capacity
                or electrical panel room for a second floor, so this often
                needs upgrading, not just extending.
              </li>
              <li>
                <strong>Structural work.</strong> Whatever reinforcement
                your existing foundation and framing need to safely carry
                the new load. This is the piece that varies most from house
                to house.
              </li>
              <li>
                <strong>Permitting and contingency.</strong> Stamped
                engineering documents, permit fees, and a reasonable
                contingency for what turns up once the work is underway.
              </li>
            </ul>

            <div className="mb-5 grid gap-4 sm:grid-cols-2">
              {[
                {
                  src: "/images/second-story-addition-cost-2-framing.jpg",
                  caption: "The new second story framed in, tied into the original roofline.",
                },
                {
                  src: "/images/second-story-addition-cost-3-sheathing.jpg",
                  caption: "Wrapped and roughed in, ready for windows and roofing.",
                },
              ].map((photo) => (
                <div key={photo.src}>
                  <Img
                    src={photo.src}
                    srcSet={`${photo.src.replace(".jpg", "-800.jpg")} 800w, ${photo.src} 1600w`}
                    sizes="(min-width: 640px) 50vw, 100vw"
                    alt={`${photo.caption}`}
                    className="h-[220px] w-full rounded-sm object-cover"
                  />
                  <p className="mt-2 text-sm text-slate-600">{photo.caption}</p>
                </div>
              ))}
            </div>

            {/* Search Console, 2026-09-24 to 2026-10-21: this guide is the page
                Google shows for "second story addition" searches with a place
                in them (Pearland, Houston Heights, Sugar Land, Katy), at
                position 10 to 20. This section gives those searches something
                specific to each place instead of a general answer. */}
            <h2 id="areas" className="mt-10 mb-4 scroll-mt-24 text-xl font-bold text-[#0B1F3A]">
              Building up in different parts of the Houston area
            </h2>
            <p className="mb-5">
              The structural questions are the same everywhere. What changes
              from one part of the metro to the next is the paperwork, the
              kind of foundation you&rsquo;re likely to find, and who else
              gets a say in what the house looks like afterward.
            </p>
            <p className="mb-5">
              <strong>Inside the City of Houston.</strong> Houston has no
              zoning, but most older subdivisions have deed restrictions, and
              the city enforces them. Some limit building height or the
              number of stories, so read yours before anyone draws an upstairs.
              In Spring Branch and the neighborhoods around it, a lot of the
              houses were built as single-story ranch homes in the 1950s and
              1960s. Their slabs and footings were sized for one roof, and
              after sixty years of clay moving under them, the first job is
              measuring what they carry today.
            </p>
            <h3 className="mt-6 mb-3 text-lg font-semibold text-[#0B1F3A]">
              Second story additions in Houston Heights
            </h3>
            <p className="mb-5">
              Parts of the Heights are city historic districts. There, an
              addition that changes how the house looks from the street needs
              a Certificate of Appropriateness from the city&rsquo;s
              historical commission before the permit, and a second story is
              usually set back toward the rear so the original front still
              reads as it did. The district design guidelines also look at the
              height of the addition relative to the original house, so the
              size of the upstairs is partly decided by what the street will
              accept, not only by what the structure can carry.
            </p>
            <p className="mb-5">
              The guidelines also look at how much house sits on the lot: the
              total floor area against the lot size, and how close the new
              upper walls come to the side property lines. On a narrow lot
              those limits can settle the size of the upstairs before the
              engineering does. Check them against your survey first, before
              you pay for drawings the commission would send back.
            </p>
            <p className="mb-5">
              That is why a second story room addition in the Heights often
              goes over the back half of the bungalow instead of the whole
              house. The front rooms and the roofline people see from the
              street stay as they are, and the new bedroom, bath and stair sit
              behind them. It can help the structure too, because the new
              floor can come down on its own line of posts and piers and lean
              less on hundred-year-old walls. How we engineer and build that
              is on our page about{" "}
              <Link href="/services/second-story-addition" className={link}>
                second story additions in Houston
              </Link>
              .
            </p>
            <p className="mb-5">
              Many Heights houses are bungalows on narrow lots, which is
              exactly why going up comes up so often there: there is no yard
              left to build out into. Most of them sit on pier-and-beam
              foundations, which changes how the new load reaches the ground.
              Instead of reinforcing a slab, the work is usually new piers and
              beams under the floor, sized for the second story before it goes
              on. Original framing in these houses is often old-growth lumber
              that is stronger than modern studs of the same size, but it has
              also been cut and patched over a century of remodels, so every
              bearing wall gets checked rather than assumed. Who signs off on
              what, place by place, is in our guide to{" "}
              <Link href="/guides/houston-addition-permits" className={link}>
                home addition permits in Houston
              </Link>
              , and more on the area is on our page on{" "}
              <Link href="/locations/houston-heights" className={link}>
                structural work in Houston Heights
              </Link>
              .
            </p>
            <h3 className="mt-6 mb-3 text-lg font-semibold text-[#0B1F3A]">
              Second story additions in Pearland
            </h3>
            <p className="mb-5">
              Pearland has its own building department, and it expects a
              sealed drawing from a Texas licensed engineer for anything that
              changes how the house carries load. A second story does. The
              city also sits across a county line: most of it is in Brazoria
              County, the north side is in Harris County and a small piece
              reaches into Fort Bend. That matters less for the building
              permit than for floodplain and drainage district requirements,
              which is where a second story here tends to pick up paperwork
              nobody planned for.
            </p>
            <p className="mb-5">
              The ground is the other half of it. Pearland is low and flat,
              the water table stays high for most of the year, and much of the
              city was built on former farmland and fill. A slab that has been
              moving because water sits against it will keep moving once it
              carries a second floor, so on a Pearland house we look at
              grading and drainage before we size anything. Most of the homes
              we are asked about here are one-story houses from the 1990s and
              2000s in subdivisions with an HOA, so the architectural review
              comes on top of the city permit, the same as in Katy and Sugar
              Land. More on the area is on our page on{" "}
              <Link href="/locations/pearland" className="text-[#0B1F3A] underline hover:no-underline">
                structural engineering in Pearland
              </Link>
              .
            </p>
            <h3 className="mt-6 mb-3 text-lg font-semibold text-[#0B1F3A]">
              Second story additions in Katy and Sugar Land
            </h3>
            <p className="mb-5">
              Lots in the master-planned
              communities are tight and the setbacks leave little room to
              build out, which is why going up comes up so often here. On top
              of the city permit, most of these neighborhoods have an HOA
              architectural review, and the stamped drawings should be
              prepared so they work for both. We documented one Katy house
              from the first evaluation through framing:{" "}
              <Link href="/projects/second-story-addition-katy" className="text-[#0B1F3A] underline hover:no-underline">
                a second story addition in Katy
              </Link>
              .
            </p>

            {/* 2026-10-31: this guide is the one page meant to rank for
                "second story addition houston" (position 12.2), so the
                hiring question that search carries is answered here too,
                and other pages link here with that phrase. */}
            <h2 id="hiring" className="mt-10 mb-4 scroll-mt-24 text-xl font-bold text-[#0B1F3A]">
              Hiring for a second story addition in Houston
            </h2>
            <p className="mb-5">
              Most people who look into a second story addition in Houston
              already know they want to build up. What they are trying to
              find is someone who can tell them whether the house will take
              it, and then do the work. We do both as one firm: the
              engineering, the permit drawings and the construction.
            </p>
            <p className="mb-5">
              The first visit is a structural check. We measure the footings,
              the bearing walls and the framing, work out what the new floor
              and roof will weigh, and tell you one of three things: the house
              can carry it as it is, it can carry it with reinforcement we can
              describe and price, or building up is the wrong answer for this
              house. The last one is the most useful to hear early, before you
              have paid for plans.
            </p>
            <p className="mb-5">
              If you want a planning number before anyone comes out, the{" "}
              <Link href="/cost-estimator" className="text-[#0B1F3A] underline hover:no-underline">
                cost estimator
              </Link>{" "}
              gives you one in two minutes. To talk it through, call{" "}
              <a href={BUSINESS.phoneHref} className="text-[#0B1F3A] underline hover:no-underline">
                {BUSINESS.phone}
              </a>
              .
            </p>

            <h2 id="steps" className="mt-10 mb-4 scroll-mt-24 text-xl font-bold text-[#0B1F3A]">
              The steps, from the first visit to move-in
            </h2>
            <p className="mb-5">
              A second story addition in Houston usually takes six to nine months from the first visit to moving
              upstairs. In order:
            </p>
            <ol className="mb-5 list-decimal space-y-2 pl-5">
              <li><strong>The structural check.</strong> One visit, with a written answer in one to two weeks.</li>
              <li><strong>Design and structural drawings.</strong> Four to eight weeks.</li>
              <li><strong>Approvals.</strong> City or county permit, HOA review, and a Certificate of Appropriateness in historic districts. Two to eight weeks depending on where you live.</li>
              <li><strong>Reinforcing what is below.</strong> One to three weeks, only if the check called for it.</li>
              <li><strong>Roof off, framing and dry-in.</strong> Two to four weeks.</li>
              <li><strong>Plumbing, wiring and air conditioning.</strong> Three to four weeks, with inspections.</li>
              <li><strong>Insulation, drywall and the stair.</strong> Two to three weeks.</li>
              <li><strong>Finishes and final inspection.</strong> Four to six weeks.</li>
            </ol>
            <p className="mb-5">
              Each step, and what you can do to keep it from running long, is in our guide to the{" "}
              <Link href="/guides/second-story-addition-timeline" className={link}>
                second story addition timeline
              </Link>
              .
            </p>

            <h2 className="mt-10 mb-4 text-xl font-bold text-[#0B1F3A]">
              Why we check the foundation before we give you a real number
            </h2>
            <p className="mb-5">
              A quote based on the floor plan alone is a guess about the one
              variable that matters most: what your house can actually
              carry. We walk through how that assessment works, and what
              happens if your foundation needs reinforcement, in our guide
              on{" "}
              <Link href="/guides/planning-a-home-addition" className="text-[#0B1F3A] underline hover:no-underline">
                planning a home addition in Houston
              </Link>
              . The short version: it&rsquo;s a smaller step than it seems
              next to the size of the project, and it&rsquo;s what keeps
              the number you&rsquo;re quoted from changing once
              construction starts.
            </p>

            <Img
              src="/images/second-story-addition-cost-4-completed.jpg"
              srcSet="/images/second-story-addition-cost-4-completed-800.jpg 800w, /images/second-story-addition-cost-4-completed.jpg 1600w"
              sizes="(min-width: 768px) 66vw, 100vw"
              alt="The finished second story, brick-matched to the original house"
              className="mb-2 h-[320px] w-full rounded-sm object-cover sm:h-[420px]"
            />
            <p className="mt-2 mb-8 text-sm text-slate-500">
              The finished second story, brick-matched to the original house.
            </p>

            <h2 id="questions" className="mt-10 mb-4 scroll-mt-24 text-xl font-bold text-[#0B1F3A]">
              Questions we hear often
            </h2>
            <div className="space-y-5">
              {faqs.map((f) => (
                <div key={f.q}>
                  <h3 className="font-semibold text-slate-800">{f.q}</h3>
                  <p className="mt-1.5 text-slate-600 leading-relaxed">
                    {f.a}
                  </p>
                </div>
              ))}
            </div>

            <h2 className="mt-10 mb-4 text-xl font-bold text-[#0B1F3A]">
              The short version
            </h2>
            <p className="mb-5">
              A second-story addition usually costs more per square foot
              than building out, because you&rsquo;re paying to prepare an
              existing structure to carry new weight, not just to build the
              new space itself. The fastest way to get a real number for
              your specific house is to start with our cost tool, then have
              us take an actual look at your foundation before you finalize
              a floor plan.
            </p>
            <p className="mb-5">
              Our page on{" "}
              <Link
                href="/services/second-story-addition"
                className="text-[#0B1F3A] underline hover:no-underline"
              >
                building a second story
              </Link>{" "}
              explains the feasibility visit and what the reinforcement
              involves. For the questions that come up around the cost, permits, deed
              restrictions, HOAs and living through the build, see our guide to{" "}
              <Link
                href="/guides/home-addition-questions"
                className="text-[#0B1F3A] underline hover:no-underline"
              >
                home addition questions
              </Link>
              . To see what one looks like finished, we wrote up a{" "}
              <Link
                href="/projects/second-story-addition-katy"
                className="text-[#0B1F3A] underline hover:no-underline"
              >
                second story addition in Katy
              </Link>
              .
            </p>
          </div>

          <div>
            <div className="rounded-sm border border-slate-200 p-5">
              <div className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                Related service
              </div>
              <Link
                href="/services/second-story-addition"
                className="mt-3 block font-semibold text-[#0B1F3A] hover:underline"
              >
                Second Story Addition Contractors
              </Link>
              <a
                href={BUSINESS.phoneHref}
                className="mt-5 block rounded-sm bg-[#EA580C] px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-[#c94b0a]"
              >
                Call {BUSINESS.phone}
              </a>
            </div>

            <div className="mt-6 rounded-sm border border-slate-200 p-5">
              <div className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                Free Tool
              </div>
              <Link
                href="/cost-estimator"
                className="mt-3 block font-semibold text-[#0B1F3A] hover:underline"
              >
                Get Your Second-Story Cost Estimate
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        heading="Wondering if your house can carry a second story?"
        subheading="Call now or request a callback and we'll get back to you the same business day."
      />
    </>
  );
}
