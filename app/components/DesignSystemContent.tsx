import Image from "next/image";
import { Open_Sans } from "next/font/google";
import Goals from "./Goals";

// The Tootoot app typeface, used only for the type specimens below.
const openSans = Open_Sans({ subsets: ["latin"], preload: false });

const GOALS = [
  "Give every color one clear meaning",
  "Make demand readable at a glance",
  "Support light and dark with the same components",
  "Explain when to use each part, not only how it looks",
];

const TILES = [
  {
    icon: "/tootoot/icons/color-roles.svg",
    width: 24.5,
    height: 25,
    title: "Color with a job",
    body: "Roles are named by what they do, such as action, progress or demand met, so the right choice is clear from the name.",
  },
  {
    icon: "/tootoot/icons/component-rules.svg",
    width: 24,
    height: 24,
    title: "Components with rules",
    body: "24 parts, from buttons to artist cards. Each has a note on when to use it, such as one large button per screen.",
  },
];

const ICONS = [
  { file: "tootoot", label: "Tootoots" },
  { file: "trending", label: "Trending" },
  { file: "events", label: "Events" },
  { file: "search", label: "Search" },
  { file: "pin", label: "City" },
  { file: "me", label: "Me" },
  { file: "share", label: "Share" },
  { file: "check", label: "Voted" },
  { file: "info", label: "Info" },
  { file: "warning", label: "Demand met" },
  { file: "back", label: "Back" },
  { file: "chevron", label: "Open" },
];

const WEIGHTS = { Light: 300, Regular: 400, SemiBold: 600, Bold: 700 };

type TypeStyle = {
  name: string;
  weight: keyof typeof WEIGHTS;
  size: number;
  lineHeight: number;
  /** Letter spacing in % of the font size. */
  tracking?: number;
  sample: string;
};

const TYPE_STYLES: TypeStyle[] = [
  { name: "Display", weight: "Light", size: 34, lineHeight: 38, tracking: -1, sample: "You decide who plays next" },
  { name: "Heading", weight: "Bold", size: 28, lineHeight: 32, tracking: -1, sample: "Foo Fighters" },
  { name: "Title/Large", weight: "Bold", size: 19, lineHeight: 23, sample: "Fontaines D.C." },
  { name: "Title/Medium", weight: "SemiBold", size: 16, lineHeight: 20, sample: "London, UK" },
  { name: "Title/Small", weight: "SemiBold", size: 14.5, lineHeight: 18, sample: "Kendrick Lamar" },
  { name: "Body/Large", weight: "Regular", size: 15, lineHeight: 24, sample: "Tootoot for a band and a city. We take it to a promoter." },
  { name: "Body/Medium", weight: "Regular", size: 13, lineHeight: 20, sample: "One vote starts a city." },
  { name: "Body/Medium Bold", weight: "Bold", size: 13, lineHeight: 20, sample: "No show is booked yet." },
  { name: "Body/Small", weight: "Regular", size: 12, lineHeight: 16, sample: "O2 Academy Brixton" },
  { name: "Body/Small Strong", weight: "SemiBold", size: 12, lineHeight: 16, sample: "Promoter reviewing" },
  { name: "Number/Large", weight: "Light", size: 26, lineHeight: 30, sample: "9,241" },
  { name: "Number/Medium", weight: "Bold", size: 18, lineHeight: 22, sample: "5,204" },
  { name: "Number/Small", weight: "Bold", size: 13, lineHeight: 16, sample: "3,233" },
  { name: "Label/Button Large", weight: "Bold", size: 16, lineHeight: 20, tracking: 5, sample: "ADD YOUR TOOTOOT" },
  { name: "Label/Button", weight: "Bold", size: 14, lineHeight: 18, tracking: 5, sample: "LOG IN" },
  { name: "Label/Quiet", weight: "SemiBold", size: 13.5, lineHeight: 18, sample: "Add another city" },
  { name: "Label/Overline", weight: "Bold", size: 10, lineHeight: 12, tracking: 16, sample: "TRENDING WORLDWIDE" },
  { name: "Label/Pill", weight: "Bold", size: 9, lineHeight: 11, tracking: 12, sample: "GATHERING" },
];

function typeSpec({ weight, size, lineHeight, tracking }: TypeStyle) {
  return [weight, `${size}/${lineHeight}`, tracking && `${tracking}%`].filter(Boolean).join(" · ");
}

function Note({ title, body }: { title: string; body: string }) {
  return (
    <div className="flex flex-col gap-4 max-w-[567px] py-6 sm:pr-4">
      <p className="text-lg font-semibold leading-7 text-[#1a1a1a]">{title}</p>
      <p className="text-base font-medium leading-[26px] text-[#6b7280]">{body}</p>
    </div>
  );
}

// ─── Approach 02: Design system ──────────────────────────────────────────────

export default function DesignSystemContent() {
  return (
    <>
      <Goals goals={GOALS} />

      {/* UI collage. On phones only the components on the left are shown, so they stay readable. */}
      <div className="relative w-full overflow-hidden aspect-[472/675] sm:aspect-[859/675]">
        <Image
          src="/tootoot/ds-ui-collage.png"
          alt="Tootoot components (buttons, search field, info note, artist card, status labels and city picker) next to a table of color roles"
          fill
          sizes="(min-width: 1152px) 811px, (min-width: 640px) 100vw, 182vw"
          className="object-cover object-left"
        />
      </div>

      {/* Principles */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-10 py-6">
        {TILES.map((t) => (
          <div key={t.title} className="flex flex-col gap-4">
            <div className="flex items-center justify-center size-10">
              <Image src={t.icon} alt="" width={t.width} height={t.height} unoptimized />
            </div>
            <div className="flex flex-col gap-3 pl-2.5 pr-4">
              <p className="text-lg font-semibold leading-7 text-[#1a1a1a]">{t.title}</p>
              <p className="text-sm font-medium leading-[22.75px] text-[#6b7280]">{t.body}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Icons */}
      <ul className="grid grid-cols-3 gap-y-[52px] bg-white py-12">
        {ICONS.map((icon) => (
          <li key={icon.file} className="flex flex-col items-center gap-4">
            <Image src={`/tootoot/icons/${icon.file}.svg`} alt="" width={44} height={44} unoptimized />
            <span className="text-base font-medium leading-[26px] text-[#6b7280]">{icon.label}</span>
          </li>
        ))}
      </ul>
      <Note
        title="A language before words"
        body="A concert starts as a feeling shared by people who haven't met. The icons carry that feeling in its smallest form: quiet enough to disappear, clear enough to act on."
      />

      {/* Type styles */}
      <ul className={`${openSans.className} flex flex-col gap-6 md:gap-5 bg-white p-6`}>
        {TYPE_STYLES.map((t) => (
          <li
            key={t.name}
            className="grid grid-cols-[1fr_auto] md:grid-cols-[132px_132px_1fr] items-center gap-x-6 gap-y-2 text-xs leading-4"
          >
            <span className="font-semibold text-[#111614]">{t.name}</span>
            <span className="font-normal text-[#141a18bd]">{typeSpec(t)}</span>
            <span
              className="col-span-2 md:col-span-1 text-[#111614]"
              style={{
                fontWeight: WEIGHTS[t.weight],
                fontSize: t.size,
                lineHeight: `${t.lineHeight}px`,
                letterSpacing: t.tracking ? `${t.tracking / 100}em` : undefined,
              }}
            >
              {t.sample}
            </span>
          </li>
        ))}
      </ul>
      <Note
        title="From one voice to many"
        body="Demand begins quietly and grows until it can't be ignored. The type follows the same arc: light where something is still a wish, bold where it starts to become real."
      />
    </>
  );
}
