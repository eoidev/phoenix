// ─── Copy ────────────────────────────────────────────────────────────────────

type Step = { title: string; body: string };

const EXPLORE: Step[] = [
  { title: "Friend’s invite", body: "Opens the city page" },
  { title: "Trending", body: "Artists near a date" },
  { title: "Search", body: "A favourite artist" },
];

/** What the artist page leads to: the condition, the fan's step and its outcome. */
const BRANCHES: { when: string; act: Step; primary?: boolean; result?: Step }[] = [
  {
    when: "No date yet",
    act: { title: "Add a tootoot", body: "Support the show" },
    primary: true,
    result: { title: "Vote counted", body: "Closer to a date" },
  },
  {
    when: "On sale",
    act: { title: "Buy a ticket", body: "Attend the show" },
    primary: true,
    result: { title: "At the concert", body: "The show is real" },
  },
  { when: "Not ready", act: { title: "Follow the artist", body: "Stay in the loop" } },
];

const PROMOTER = "Promoter says yes";
const INVITE = "Invite brings the next fan";
const BROWSE = "Keep browsing";

const DESCRIPTION =
  "User flow in four stages: explore, decide, act, result. A friend's invite, trending and search all lead to the artist page, which shows 3,233 of 5,000 votes for London. With no date yet, the fan adds a tootoot and the vote is counted. When the show is on sale, the fan buys a ticket and goes to the concert. A fan who is not ready follows the artist and keeps browsing. A counted vote can lead to a ticket when a promoter says yes, and an invite brings the next fan.";

// ─── Boxes ───────────────────────────────────────────────────────────────────

const TITLE = "text-sm font-semibold leading-5";
const BODY = "text-xs font-medium leading-4";
const LABEL = `${BODY} text-[#6b7280] whitespace-nowrap`;
const STAGE = "font-mono text-xs font-normal leading-4 tracking-[1.2px] text-[#6b7280] uppercase";

function Box({ step, primary, className = "" }: { step: Step; primary?: boolean; className?: string }) {
  return (
    <div
      className={`flex min-h-[68px] flex-col justify-center gap-0.5 border py-[13px] pl-3 pr-2 @min-[780px]:pl-4 ${
        primary ? "border-[#1a1a1a] bg-[#1a1a1a] text-white" : "border-[#e5eaeb] bg-white text-[#1a1a1a]"
      } ${className}`}
    >
      <p className={TITLE}>{step.title}</p>
      <p className={`${BODY} ${primary ? "opacity-70" : "text-[#6b7280]"}`}>{step.body}</p>
    </div>
  );
}

function ArtistPage({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col justify-between gap-6 border border-[#1a1a1a] bg-white px-4 pb-4 pt-3.5 ${className}`}>
      <div className="flex flex-col gap-1.5">
        <p className={`${TITLE} text-[#1a1a1a]`}>Artist page</p>
        <p className={`${BODY} text-[#6b7280]`}>
          Shows where fans want the show, how close it is, and one clear next step.
        </p>
      </div>
      <div className="flex flex-col gap-2.5">
        <div>
          <p className={`${TITLE} text-[#1a1a1a]`}>3,233 of 5,000</p>
          <p className={`${BODY} text-[#6b7280]`}>1,767 to go in London</p>
        </div>
        <div className="h-0.5 bg-[#e5eaeb]">
          <div className="h-full w-[65%] bg-[#1a1a1a]" />
        </div>
      </div>
    </div>
  );
}

// ─── Lines ───────────────────────────────────────────────────────────────────

const HEAD_ROTATION = { right: "", down: "rotate-90", up: "-rotate-90" };

/** Arrowhead from Figma. Its tip is at the middle of the right edge before rotation. */
function Head({ to, className }: { to: keyof typeof HEAD_ROTATION; className: string }) {
  return (
    <svg
      width="8"
      height="8"
      viewBox="0 0 8 8"
      fill="none"
      className={`absolute ${HEAD_ROTATION[to]} ${className}`}
    >
      <path d="M4.3 0.8L7.5 4L4.3 7.2" stroke="#6b7280" strokeLinecap="round" />
    </svg>
  );
}

/** Horizontal arrow that fills the gap between two boxes and stops 2px short of the next one. */
function Arrow({ className = "" }: { className?: string }) {
  return (
    <span className={`relative mr-0.5 block h-px self-center bg-[#6b7280] ${className}`}>
      <Head to="right" className="-right-px top-1/2 -translate-y-1/2" />
    </span>
  );
}

function ArrowDown() {
  return (
    <span className="relative mx-auto my-2 block h-6 w-px bg-[#6b7280]">
      <Head to="down" className="-bottom-px left-1/2 -translate-x-1/2" />
    </span>
  );
}

type LineProps = { x1: string; y1: string; x2: string; y2: string };

/** Lines in an SVG that stretches with its parent, so dashes keep their size. */
function Lines({ lines, dashed }: { lines: LineProps[]; dashed?: boolean }) {
  return (
    <svg className="absolute inset-0 size-full overflow-visible" fill="none">
      {lines.map((l, i) => (
        <line key={i} {...l} stroke="#6b7280" strokeDasharray={dashed ? "3 3" : undefined} />
      ))}
    </svg>
  );
}

/** Label that sits on a line and hides the part behind it. */
function LineLabel({ children, className }: { children: string; className: string }) {
  return (
    <span className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-2.5 ${LABEL} ${className}`}>
      {children}
    </span>
  );
}

const LEFT = { x1: "0", y1: "0", x2: "0", y2: "100%" };
const RIGHT = { x1: "100%", y1: "0", x2: "100%", y2: "100%" };
const TOP = { x1: "0", y1: "0", x2: "100%", y2: "0" };
const BOTTOM = { x1: "0", y1: "100%", x2: "100%", y2: "100%" };

/** Line from "Vote counted" down to "Buy a ticket". Fills its parent's width, 42px tall. */
function PromoterLine({ className }: { className: string }) {
  return (
    <div className={`absolute ${className}`}>
      <Lines
        lines={[
          { x1: "100%", y1: "0", x2: "100%", y2: "22" },
          { x1: "0", y1: "22", x2: "100%", y2: "22" },
          { x1: "0", y1: "22", x2: "0", y2: "100%" },
        ]}
      />
      <Head to="down" className="-bottom-px left-0 -translate-x-1/2" />
      <LineLabel className="top-[22px]">{PROMOTER}</LineLabel>
    </div>
  );
}

// ─── Four columns, for a column of 680px and up ──────────────────────────────

/**
 * Columns are box, gap, box, gap, box, gap, box. From 780px they keep the proportions
 * of the design; below that the gaps shrink first. --explore, --act and --result are
 * the centers of those columns, as a distance from the left or right edge.
 */
const WIDE_COLUMNS =
  "grid-cols-[135fr_24fr_150fr_74fr_131fr_24fr_120fr] [--explore:10.258%] [--act:31.839%] [--result:9.119%] " +
  "@min-[780px]:grid-cols-[150fr_40fr_168fr_100fr_165fr_40fr_140fr] @min-[780px]:[--explore:9.34%] @min-[780px]:[--act:32.69%] @min-[780px]:[--result:8.717%]";

const ROWS = ["row-start-1", "row-start-3", "row-start-5"];

function WideFlow() {
  return (
    <div className="hidden px-3 pb-[72px] pt-[26px] @min-[680px]:block @min-[780px]:px-7">
      <div className={`grid text-center ${WIDE_COLUMNS} ${STAGE}`}>
        <p className="col-start-1">Explore</p>
        <p className="col-start-3">Decide</p>
        <p className="col-start-5">Act</p>
        <p className="col-start-7">Result</p>
      </div>

      <div className={`relative mt-[70px] grid grid-rows-[68px_44px_68px_44px_68px] ${WIDE_COLUMNS}`}>
        {EXPLORE.map((step, i) => (
          <Box key={step.title} step={step} className={`col-start-1 ${ROWS[i]}`} />
        ))}
        {EXPLORE.map((step, i) => (
          <Arrow key={step.title} className={`col-start-2 ${ROWS[i]}`} />
        ))}

        <ArtistPage className="col-start-3 row-span-5 row-start-1" />

        {BRANCHES.map((b, i) => (
          <div key={b.when} className={`relative col-start-4 grid ${ROWS[i]}`}>
            <span className={`absolute inset-x-0 top-3 text-center ${LABEL}`}>{b.when}</span>
            <Arrow />
          </div>
        ))}
        {BRANCHES.map((b, i) => (
          <Box key={b.when} step={b.act} primary={b.primary} className={`col-start-5 ${ROWS[i]}`} />
        ))}
        {BRANCHES.map((b, i) => b.result && <Arrow key={b.when} className={`col-start-6 ${ROWS[i]}`} />)}
        {BRANCHES.map(
          (b, i) => b.result && <Box key={b.when} step={b.result} className={`col-start-7 ${ROWS[i]}`} />
        )}

        <PromoterLine className="left-[calc(100%-var(--act))] right-(--result) top-[68px] h-[42px]" />

        {/* Vote counted → Friend's invite */}
        <div className="absolute -top-7 left-(--explore) right-(--result) h-7">
          <Lines dashed lines={[TOP, { ...LEFT, y2: "26" }, RIGHT]} />
          <Head to="down" className="bottom-px left-0 -translate-x-1/2" />
          <LineLabel className="top-0">{INVITE}</LineLabel>
        </div>

        {/* Follow the artist → Search */}
        <div className="absolute -bottom-7 left-(--explore) right-(--act) h-7">
          <Lines dashed lines={[BOTTOM, { ...LEFT, y1: "2" }, RIGHT]} />
          <Head to="up" className="left-0 top-px -translate-x-1/2" />
          <LineLabel className="top-full">{BROWSE}</LineLabel>
        </div>
      </div>
    </div>
  );
}

// ─── Stacked, for phones ─────────────────────────────────────────────────────

const STACKED_COLUMNS = "grid grid-cols-[131fr_24fr_126fr]";

function StackedFlow() {
  return (
    <div className="mx-auto max-w-[480px] px-4 py-7 @min-[680px]:hidden">
      <p className={`mb-3 text-center ${STAGE}`}>Explore</p>
      <div className="flex flex-col gap-2">
        {EXPLORE.map((step) => (
          <Box key={step.title} step={step} />
        ))}
      </div>
      <ArrowDown />

      <p className={`mb-3 text-center ${STAGE}`}>Decide</p>
      <ArtistPage />
      <ArrowDown />

      <div className={`${STACKED_COLUMNS} text-center ${STAGE}`}>
        <p>Act</p>
        <p className="col-start-3">Result</p>
      </div>
      {BRANCHES.map((b, i) => (
        <div key={b.when} className={`relative ${i === 1 ? "pt-[58px]" : "pt-9"}`}>
          {/* The label sits just above the box it belongs to */}
          {i === 1 && (
            <PromoterLine className="left-[calc(100%*65.5/281)] right-[calc(100%*63/281)] top-0 h-14" />
          )}
          <div className="relative">
            <span className={`absolute bottom-full left-0 mb-1.5 ${LABEL}`}>{b.when}</span>
            {/* Up arrow: the invite leads back to the top of the flow */}
            {i === 0 && (
              <span className={`absolute bottom-full right-0 mb-1.5 flex gap-2 ${LABEL}`}>
                <span className="relative my-0.5 w-px bg-[#6b7280]">
                  <Head to="up" className="-top-px left-1/2 -translate-x-1/2" />
                </span>
                {INVITE}
              </span>
            )}
            <div className={STACKED_COLUMNS}>
              <Box step={b.act} primary={b.primary} />
              <Arrow />
              {b.result ? (
                <Box step={b.result} />
              ) : (
                <span className={`self-center pl-2 ${LABEL}`}>{BROWSE}</span>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Approach 04: Bridging exploration and action ────────────────────────────

export default function UserFlowContent() {
  return (
    <div role="img" aria-label={DESCRIPTION} className="@container bg-white">
      <WideFlow />
      <StackedFlow />
    </div>
  );
}
