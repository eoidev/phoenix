export const revalidate = 60;

import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import FadeUp from "../../components/FadeUp";
import ApproachDeepDive, { type DeepDive } from "../../components/ApproachDeepDive";
import Footer from "../../components/Footer";
import SectionNav from "../../components/SectionNav";
import TootootFlow from "../../components/TootootFlow";
import { getProjectBySlug } from "../../../sanity/queries";

type Params = Promise<{ slug: string }>;

type Block = {
  _key: string;
  _type: string;
  style?: string;
  listItem?: string;
  children?: { _key: string; text: string; marks?: string[] }[];
};

type ApproachItem = { _key: string; title: string; body: string; detail?: string; imageUrl?: string; images?: string[]; deepDive?: DeepDive; designSystem?: boolean };
type CardItem = { key: string; body: string };

// Deep-dive content for the first Approach card ("Simplified user flows").
// Attached to item 0 below and rendered inline in the Approach section.
const SIMPLIFIED_FLOWS_DEEP_DIVE: DeepDive = {
  goals: [
    "Make an unconfirmed event feel concrete",
    "Turn interest into a measurable commitment",
    "Show progress toward a real date at a glance",
    "Keep fans informed when demand stalls or an event is cancelled",
  ],
  heroImage: "/tootoot/dd-hero-trending-light.png",
  stat: { value: "70%", label: "vote-to-ticket rate" },
  statImage: "/tootoot/dd-stat-foofighters.png",
  highlights: [
    "Three core journeys mapped end to end from research — discovery, demand, and confirmation.",
    "Stress-tested against stalled demand and cancelled events, so uncertainty never feels like risk.",
    "Steps cut and screens consolidated over two review rounds — tight flows, minimal onboarding.",
  ],
  flow: [
    {
      title: "Trending",
      body: "See where momentum is building — artists and cities closest to a real date.",
      image: "/tootoot/dd-flow-trending-v3.png",
      imageHeight: 2864,
      scrolled: 40,
    },
    {
      title: "Artist page",
      body: "Make invisible demand visible. A live map shows where fans want the artist, while clear messaging explains that no show is booked and nothing is charged yet.",
      image: "/tootoot/dd-flow-artist-v3.png",
      imageHeight: 1748,
    },
    {
      title: "Add your tootoot",
      body: "Ask for a concert in under a minute. Fans pick the city, timing, number of tickets and a fair price, and see how their tootoot moves the city toward its target.",
      image: "/tootoot/dd-flow-addtootoot-v3.png",
      imageHeight: 1748,
    },
  ],
};

// Copy for the second Approach item. Replaces the title and text from Sanity;
// the rest of the section is in DesignSystemContent.
const DESIGN_SYSTEM_ITEM = {
  title: "Design system",
  body: "I turned the Tootoot screens into one shared system of colors, type and components, so every part of the app talks about demand in the same way.",
  detail:
    "The starting point was the screens themselves. I pulled out the patterns they repeated and rebuilt them as 24 components, 18 text styles and 42 color roles. Every component carries a short note on when to use it. The result is a single reference for how a vote, a progress bar or a confirmed date should look, in light and dark.",
  designSystem: true,
};

// Third Approach card. Same as above: the copy lives here and overrides Sanity.
const SYSTEM_THINKING_ITEM = {
  title: "System thinking",
  body: "Every screen in Tootoot reads from the same demand. One vote moves the trending list, the artist page and the map together, so fans always see one story.",
  detail:
    "A concert here has no date yet, only an artist, a city, a target and a count. I used those four things as the base of the whole product. Each screen shows them at a different size, from a pin on the map to a full page. When the count reaches the target, the color, the label and the next step change with it.",
  systemThinking: true,
};

// Fourth Approach card. The copy lives here because Sanity has no detail text for it.
const USER_FLOW_ITEM = {
  title: "Bridging exploration and action",
  body: "Special attention was given to connecting browsing behavior (exploring artists/events) with meaningful actions (supporting or attending events).",
  detail:
    "I introduced persistent contextual CTAs that surfaced at natural pause points in the browsing experience, without feeling interruptive. Progress indicators on artist pages showed how close an event was to being confirmed — a low-effort but emotionally resonant nudge to take action.",
  userFlow: true,
};

// Fifth Approach card. Same as above: the copy lives here and overrides Sanity.
const UNCERTAINTY_ITEM = {
  title: "Design for uncertainty",
  body: "Fans vote for concerts that may never happen. I designed the wait, so people always know what is certain, what is not, and what comes next.",
  detail:
    "Until a promoter says yes, all we have is a number. So wherever fans vote, the app says two things in plain words: no show is booked yet, and nothing is charged. It never hints at a date it does not have, and if the answer is no, fans hear that too.",
  uncertainty: true,
};

// ─── Block helpers ─────────────────────────────────────────────────────────────

function blockText(b: Block): string {
  return (b.children ?? []).map((c) => c.text ?? "").join("");
}

function extractBullets(blocks: Block[] | null | undefined): CardItem[] {
  if (!blocks) return [];
  return blocks
    .filter((b) => b.listItem === "bullet")
    .map((b) => ({ key: b._key, body: blockText(b) }))
    .filter((i) => i.body);
}

function extractParagraphs(blocks: Block[] | null | undefined): string[] {
  if (!blocks) return [];
  return blocks
    .filter((b) => !b.listItem)
    .map((b) => blockText(b))
    .filter(Boolean);
}

// ─── Hardcoded fallback content for tootoot ────────────────────────────────────

const fallback = {
  title: "Tootoot",
  headline: "Turning fan demand into live concerts",
  category: "Product Design",
  description:
    "Fan-driven concert demand platform enabling users to drive event bookings in their city.",
  tags: ["Product Design", "UX Research", "Design System", "Mobile"],
  roleParagraphs: [
    "I worked as a Product Designer responsible for shaping both the user experience and visual direction of the Tootoot platform. My scope covered the full design lifecycle — from early concept exploration and UX flows to high-fidelity UI and interaction design.",
    "I collaborated closely with stakeholders to translate the product vision into a cohesive experience, focusing on creating an intuitive interface that supports both fan engagement and event discovery.",
  ],
  opportunitiesIntro:
    "Tootoot introduced an innovative concept — enabling fans to drive demand for concerts in their city.",
  opportunitiesCards: [
    { key: "o1", body: "Reducing uncertainty in a model where events are not yet confirmed" },
    { key: "o2", body: "Motivating user participation in creating and supporting event demand" },
    { key: "o3", body: "Designing a system that balances community interaction with transactional flows" },
    { key: "o4", body: "Creating a clear and engaging discovery experience across cities, artists, and events" },
  ] as CardItem[],
  approach: [
    {
      _key: "1",
      title: "Simplified user flows",
      body: "I designed clear pathways for key actions such as discovering events, expressing interest, and tracking demand — reducing friction in a relatively unfamiliar concept.",
      detail: "Starting from user research findings, I mapped out the core journeys — discovering an artist, expressing demand, and tracking progress toward a confirmed event. Each flow was stress-tested against edge cases: what happens when demand stalls? When an event gets cancelled? I ran two rounds of flow reviews with stakeholders, cutting unnecessary steps and consolidating screens wherever the mental model allowed.",
    },
    {
      _key: "2",
      title: "Visual hierarchy & dark UI system",
      body: "I created a modern interface aligned with the music and events domain, using contrast and spacing to guide attention and highlight key actions.",
      detail: "I chose a dark-first palette anchored in deep blacks and warm accents — deliberate references to the venue and live music world. Typography was set at a generous scale to create energy on the screen, with a strict hierarchy: primary actions always the largest and brightest element in view.",
    },
    {
      _key: "3",
      title: "System thinking",
      body: "Instead of designing isolated screens, I focused on building a coherent system of components and patterns, ensuring consistency across the platform.",
      detail: "Rather than designing page by page, I built a shared component library from the first sprint — buttons, cards, status indicators, navigation patterns. New screens assembled from proven pieces, and engineers had a single source of truth for every interactive state, spacing rule, and colour token.",
    },
    {
      _key: "4",
      title: "Bridging exploration and action",
      body: "Special attention was given to connecting browsing behavior (exploring artists/events) with meaningful actions (supporting or attending events).",
      detail: "I introduced persistent contextual CTAs that surfaced at natural pause points in the browsing experience, without feeling interruptive. Progress indicators on artist pages showed how close an event was to being confirmed — a low-effort but emotionally resonant nudge to take action.",
    },
    {
      _key: "5",
      title: "Design for uncertainty",
      body: "I explored ways to communicate event status, demand levels, and progress clearly — helping users understand where they are in the journey.",
      detail: "I developed a clear status system with four states — Gathering demand, Almost there, Confirmed, and Closed — each with distinct visual language and microcopy. Language stayed optimistic and community-framed rather than transactional, reducing the perceived risk of joining an unconfirmed event.",
    },
  ] as ApproachItem[],
  impactIntro:
    "The result was a cohesive product experience that made a complex, non-traditional concept more understandable and engaging for users.",
  impactCards: [
    { key: "i1", body: "Delivered a clear and visually compelling interface aligned with the target audience" },
    { key: "i2", body: "Transformed an abstract idea into tangible user flows and interactions" },
    { key: "i3", body: "Established a scalable design foundation for future product growth" },
    { key: "i4", body: "Improved the connection between user engagement and key platform actions" },
  ] as CardItem[],
  reflection:
    "This project highlighted the importance of designing not only for usability, but also for user trust and motivation, especially in products where outcomes are uncertain.",
};

const sectionAnchors = [
  { id: "role", label: "My role" },
  { id: "opportunities", label: "Opportunities" },
  { id: "approach", label: "Approach" },
  { id: "impact", label: "Impact & Outcomes" },
  { id: "outputs", label: "Glimpse of Outputs" },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function ProjectPage({ params }: { params: Params }) {
  const { slug } = await params;

  const sanityData = await getProjectBySlug(slug).catch(() => null);
  if (!sanityData && slug !== "tootoot") notFound();

  const sd = sanityData as {
    title?: string;
    headline?: string | null;
    category?: string;
    description?: string;
    tags?: string[];
    imageUrl?: string | null;
    keyVisualUrl?: string | null;
    platformConceptText?: string | null;
    screen1Url?: string | null;
    screen2Url?: string | null;
    screen3Url?: string | null;
    role?: Block[];
    opportunities?: Block[];
    approach?: ApproachItem[];
    impact?: Block[];
    reflection?: Block[];
  } | null;

  // Derive display data
  const title = sd?.title ?? fallback.title;
  // Hero headline; falls back to the project title when no headline is set in Sanity.
  const headline = sd ? sd.headline || title : fallback.headline;
  const category = sd?.category ?? fallback.category;
  const description = sd?.description ?? fallback.description;
  const tags: string[] = sd?.tags ?? fallback.tags;
  const keyVisualUrl = sd?.keyVisualUrl ?? null;
  // The line break in the Sanity text is a U+2028, which browsers don't render.
  const platformConceptText = sd?.platformConceptText?.replace(/\u2028/g, "\n") ?? null;
  // Platform concept phones, exported from the Figma "Visual Showcase" frame.
  // These are static files and take precedence over the screen1-3 images in Sanity.
  const screens = [
    { src: "/tootoot/platform-screen-1.png", alt: "Tootoot onboarding: Tell them where to play" },
    { src: "/tootoot/platform-screen-2.png", alt: "Tootoot onboarding: Demand becomes a date" },
    { src: "/tootoot/platform-screen-3.png", alt: "Tootoot onboarding: The first global map of music fans" },
  ];

  const roleParagraphs = sd?.role
    ? extractParagraphs(sd.role)
    : fallback.roleParagraphs;

  const opportunitiesIntro = sd?.opportunities
    ? extractParagraphs(sd.opportunities).join(" ")
    : fallback.opportunitiesIntro;
  const opportunitiesCards: CardItem[] = sd?.opportunities
    ? extractBullets(sd.opportunities)
    : fallback.opportunitiesCards;

  const approachItems: ApproachItem[] = (sd?.approach ?? fallback.approach).map(
    (item, i) => {
      // The title is set here because the one in Sanity ends in a stray "1".
      if (i === 0)
        return { ...item, title: "Simplified user flows", deepDive: SIMPLIFIED_FLOWS_DEEP_DIVE };
      if (i === 1) return { ...item, ...DESIGN_SYSTEM_ITEM };
      if (i === 2) return { ...item, ...SYSTEM_THINKING_ITEM };
      if (i === 3) return { ...item, ...USER_FLOW_ITEM };
      if (i === 4) return { ...item, ...UNCERTAINTY_ITEM };
      return item;
    }
  );

  const impactIntro = sd?.impact
    ? extractParagraphs(sd.impact).join(" ")
    : fallback.impactIntro;
  const impactCards: CardItem[] = sd?.impact
    ? extractBullets(sd.impact)
    : fallback.impactCards;

  const reflection = sd?.reflection
    ? extractParagraphs(sd.reflection).join(" ")
    : fallback.reflection;

  return (
    <>
      {/* ── Top nav ── */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#f5f5f7]/90 backdrop-blur-md border-b border-[#e5eaeb]">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <Link href="/" className="hover:opacity-60 transition-opacity">
            <Image src="/eoi-logo.svg" alt="EOI" width={48} height={30} />
          </Link>
          <Link
            href="/#work"
            className="text-sm text-[#6b7280] hover:text-[#1a1a1a] transition-colors"
          >
            ← Back to work
          </Link>
        </div>
      </header>

      <main className="pt-20">

        {/* ── Hero ── */}
        <section className="pt-32 md:pt-52 pb-20">
          <div className="max-w-6xl mx-auto px-6">
            <FadeUp>
              <div className="flex flex-col gap-5">
                <p className="text-xs font-normal uppercase tracking-[1.2px] leading-4 text-[#6b7280]">
                  {category}
                </p>
                <h1 className="text-6xl sm:text-7xl md:text-8xl font-light text-[#1a1a1a] leading-[1.05] tracking-tight text-balance">
                  {headline}
                </h1>
                <p className="max-w-[480px] text-lg font-normal leading-[29.25px] text-[#6b7280]">
                  {description}
                </p>
                <div className="flex flex-wrap gap-1">
                  {(tags || []).map((tag) => (
                    <span
                      key={tag}
                      className="text-sm font-normal text-[#6b7280] bg-white border border-[#e5eaeb] px-3 py-[7px] leading-5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </FadeUp>
          </div>
        </section>

        {/* ── Visual showcase ── */}
        <section className="relative pt-28 pb-6 overflow-hidden">
          {/* Background: concert image or dark fallback */}
          {keyVisualUrl ? (
            <div className="absolute inset-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={keyVisualUrl} alt="" className="absolute inset-0 w-full h-full object-cover object-center" />
            </div>
          ) : (
            <div className="absolute inset-0 bg-[#1a1a1a]" />
          )}

          <FadeUp>
            <div className="relative flex flex-col items-center text-center gap-6 px-6">
              <p className="text-xs uppercase tracking-[1.2px] text-white/60">
                Platform concept
              </p>
              <h3 className="text-4xl font-light text-white leading-[1.375]">
                Where fans drive the show.
              </h3>
              {/* Stats bar */}
              <div className="w-full max-w-4xl border-t border-white/10 mt-4 pt-8">
                <div className="grid grid-cols-3 gap-8">
                  <div>
                    <p className="text-3xl md:text-[56px] md:leading-[49.5px] font-light text-white">+30%</p>
                    <p className="text-sm text-white/60 mt-1">increased artist income</p>
                  </div>
                  <div>
                    <p className="text-3xl md:text-[56px] md:leading-[49.5px] font-light text-white">70%</p>
                    <p className="text-sm text-white/60 mt-1">vote-to-ticket</p>
                  </div>
                  <div>
                    <p className="text-3xl md:text-[56px] md:leading-[49.5px] font-light text-white">90%</p>
                    <p className="text-sm text-white/60 mt-1">revenue from live</p>
                  </div>
                </div>
              </div>
              {platformConceptText && (
                <p className="text-lg text-white leading-relaxed max-w-4xl mt-4 sm:whitespace-pre-line">
                  {platformConceptText}
                </p>
              )}
              {/* 3 phone screenshots */}
              <div className="flex flex-col lg:flex-row gap-6 lg:gap-32 mt-6">
                {screens.map((screen) => (
                  <div key={screen.src} className="relative w-[241px] h-[543px] shrink-0">
                    <Image src={screen.src} alt={screen.alt} fill sizes="241px" className="object-contain" />
                  </div>
                ))}
              </div>
              {/* Quote */}
              <figure className="flex max-w-[876px] flex-col items-center gap-4 py-12 sm:px-4">
                <blockquote className="text-2xl sm:text-3xl sm:leading-9 font-light text-white">
                  “We&apos;re building a community of people who love going to concerts.”
                </blockquote>
                <figcaption className="text-lg font-medium leading-[29.25px] text-white/60">
                  Michal Švihra, co-founder of Tootoot
                </figcaption>
              </figure>
            </div>
          </FadeUp>
        </section>

        {/* ── Section anchor nav ── */}
        <SectionNav sections={sectionAnchors} />

        {/* ── My Role ── */}
        <section id="role" className="max-w-6xl mx-auto px-6 py-24">
          <FadeUp>
            <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-x-16 gap-y-6">
              <p className="text-xs uppercase tracking-widest text-[#6b7280] md:pt-1">
                My Role
              </p>
              <div className="space-y-4 max-w-2xl">
                {(roleParagraphs || []).map((par, i) => (
                  <p key={i} className="text-[#1a1a1a] leading-relaxed">
                    {par}
                  </p>
                ))}
              </div>
            </div>
          </FadeUp>
        </section>

        {/* ── Opportunities ── */}
        <section id="opportunities" className="border-t border-[#e5eaeb] py-24">
          <div className="max-w-6xl mx-auto px-6">
            <FadeUp>
              <div className="mb-12">
                <p className="text-xs uppercase tracking-widest text-[#6b7280] mb-4">
                  Challenges
                </p>
                <h2 className="text-3xl font-light text-[#1a1a1a] mb-6">
                  Opportunities
                </h2>
                {opportunitiesIntro && (
                  <p className="text-[#6b7280] leading-relaxed max-w-2xl">
                    {opportunitiesIntro}
                  </p>
                )}
              </div>
            </FadeUp>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {(opportunitiesCards || []).map((item, i) => (
                <FadeUp key={item.key} delay={i * 70}>
                  <div className="bg-white p-7 h-full flex flex-col gap-4">
                    <span className="text-xs text-[#6b7280] font-mono tracking-wider">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="text-sm text-[#1a1a1a] leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>

        {/* ── Approach ── */}
        <section id="approach" className="border-t border-[#e5eaeb] py-24">
          <div className="max-w-6xl mx-auto px-6">
            <FadeUp>
              <div className="mb-14">
                <p className="text-xs uppercase tracking-widest text-[#6b7280] mb-4">
                  How I worked
                </p>
                <h2 className="text-3xl font-light text-[#1a1a1a]">Approach</h2>
              </div>
            </FadeUp>

            <ApproachDeepDive items={approachItems} />
          </div>
        </section>

        {/* ── Impact & Outcomes ── */}
        <section id="impact" className="border-t border-[#e5eaeb] py-24">
          <div className="max-w-6xl mx-auto px-6">
            <FadeUp>
              <div className="mb-12">
                <p className="text-xs uppercase tracking-widest text-[#6b7280] mb-4">
                  Outcomes
                </p>
                <h2 className="text-3xl font-light text-[#1a1a1a] mb-6">
                  Impact & Outcomes
                </h2>
                {impactIntro && (
                  <p className="text-[#6b7280] leading-relaxed max-w-2xl">
                    {impactIntro}
                  </p>
                )}
              </div>
            </FadeUp>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(impactCards || []).map((item, i) => (
                <FadeUp key={item.key} delay={i * 70}>
                  <div className="bg-[#fafaf9] p-8 h-full flex flex-col gap-5">
                    <span className="text-xs text-[#6b7280] font-mono tracking-wider">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="text-base text-[#1a1a1a] leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>

        {/* ── Glimpse of Outputs ── */}
        <section id="outputs" className="border-t border-[#e5eaeb] py-24">
          <div className="max-w-6xl mx-auto px-6">
            <FadeUp>
              <div className="mb-8">
                <p className="text-xs uppercase tracking-widest text-[#6b7280] mb-2">
                  Gallery
                </p>
                <h2 className="text-3xl font-light text-[#1a1a1a]">
                  Glimpse of Outputs
                </h2>
              </div>
            </FadeUp>

            <FadeUp>
              <TootootFlow />
            </FadeUp>
          </div>
        </section>

        {/* ── Reflection ── */}
        <section className="border-t border-[#e5eaeb] py-24">
          <div className="max-w-6xl mx-auto px-6">
            <FadeUp>
              <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-x-16 gap-y-6">
                <p className="text-xs uppercase tracking-widest text-[#6b7280] md:pt-1">
                  Reflection
                </p>
                <p className="text-xl font-light text-[#1a1a1a] leading-relaxed max-w-2xl">
                  {reflection}
                </p>
              </div>
            </FadeUp>
          </div>
        </section>

        {/* ── Next case CTA ── */}
        <section className="border-t border-[#e5eaeb]">
          <Link href="/#work" className="group block">
            <div className="max-w-6xl mx-auto px-6 py-24 flex items-end justify-between gap-8">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#6b7280] mb-5">
                  Next case
                </p>
                <h2 className="text-5xl md:text-6xl font-light text-[#1a1a1a] group-hover:opacity-50 transition-opacity duration-500">
                  Explore more work
                </h2>
              </div>
              <div className="shrink-0 w-14 h-14 rounded-full border border-[#e5eaeb] flex items-center justify-center group-hover:bg-[#1a1a1a] group-hover:border-[#1a1a1a] transition-all duration-300">
                <span className="text-base text-[#1a1a1a] group-hover:text-white transition-colors">
                  →
                </span>
              </div>
            </div>
          </Link>
        </section>

      </main>

      <Footer />
    </>
  );
}
