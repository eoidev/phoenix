import type { ReactNode } from "react";
import Image from "next/image";
import { Note, Tiles, openSans } from "./ApproachParts";
import Goals from "./Goals";
import { Count, LINE, ProgressBar, StatusPill, type Status } from "./TootootParts";

const GOALS = [
  "Put a number on “not confirmed yet”",
  "Never let demand look like a booking",
  "Say what is free before asking for a vote",
  "Give fans an answer either way",
];

const TILES = [
  {
    icon: "/tootoot/icons/next-step.svg",
    width: 25,
    height: 24,
    title: "A number, not a maybe",
    body: "“Not confirmed” feels vague. “1,767 to go” tells a fan how far away the show is, and that one more vote counts.",
  },
  {
    icon: "/tootoot/icons/money.svg",
    width: 27,
    height: 27,
    title: "No surprises about money",
    body: "Screens that ask for a vote also say it is free. Fans pay only when there is a real date to pay for.",
  },
];

// ─── What fans are told while they wait ──────────────────────────────────────

type Stage = {
  question: string;
  when: string;
  status: Status;
  count: string;
  left: string;
  met?: boolean;
  note: { icon: string; style: string; lead: string; text: string };
};

const STAGES: Stage[] = [
  {
    question: "Will it happen?",
    when: "Votes are still coming in",
    status: "Gathering",
    count: "3,233",
    left: "1,767 to go",
    note: {
      icon: "/tootoot/icons/info.svg",
      style: "border-[#0272ac59] bg-[#0089cf1a]",
      lead: "No show is booked yet.",
      text: "London needs 1,767 more tootoots before we take it to a promoter. Nothing is charged until a real date goes on sale.",
    },
  },
  {
    question: "So, is it on?",
    when: "The target is reached",
    status: "Demand met",
    count: "5,124",
    left: "Promoter reviewing",
    met: true,
    note: {
      icon: "/tootoot/icons/warning-amber.svg",
      style: "border-[#966c0061] bg-[#a87a001f]",
      lead: "Target reached.",
      text: "A promoter has 14 days to take the date. You’ll get the answer either way.",
    },
  },
];

const OUTCOMES: { when: string; status: Status; title: string; body: string }[] = [
  {
    when: "If a promoter says yes",
    status: "Confirmed",
    title: "Friday 14 November, 19:30",
    body: "The venue and date are locked. Tootoot voters get the first 48 hours to buy.",
  },
  {
    when: "If no promoter takes it",
    status: "Expired",
    title: "This show isn’t going ahead",
    body: "No promoter took it this time. Nothing was charged, and your vote is returned.",
  },
];

function CityCard({ status, children }: { status: Status; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3 rounded-[18px] border border-[#141a181f] bg-white bg-clip-padding p-[15px]">
      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
        <div className="flex items-center gap-2.5">
          <p className="text-base font-semibold leading-5 text-[#111614]">London</p>
          <StatusPill status={status} />
        </div>
        <p className="text-xs leading-4 text-[#141a18bd]">O2 Academy Brixton</p>
      </div>
      {children}
    </div>
  );
}

/** 5px dot at the end of a line. Position it by its center. */
function Dot({ className }: { className: string }) {
  return (
    <span
      className={`absolute z-10 size-[5px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#141a18bd] ${className}`}
    />
  );
}

/**
 * Two stages on a vertical line that splits into two outcomes. --rail is the distance
 * from the left edge to that line and --arm the distance from the line to the cards.
 * When the column is narrow, the line runs down the left edge and everything stacks.
 */
function WaitDiagram() {
  return (
    <div className="@container">
      <div
        className={`${openSans.className} py-6 font-normal [--arm:20px] [--rail:3px] @min-[640px]:px-[17px] @min-[640px]:[--arm:24px] @min-[640px]:[--rail:166px] @min-[780px]:[--arm:37px] @min-[780px]:[--rail:236px]`}
      >
        {STAGES.map((stage, i) => (
          <div key={stage.question} className="relative pb-10 pl-[calc(var(--rail)+var(--arm))]">
            {/* The line down, from this stage's dot to the next one or to the split */}
            <span
              className={`${LINE} left-(--rail) top-2.5 w-px @min-[640px]:top-[26px] ${
                i === 0 ? "-bottom-2.5 @min-[640px]:-bottom-[26px]" : "-bottom-2 @min-[640px]:bottom-3"
              }`}
            />
            <Dot className="left-[calc(var(--rail)+0.5px)] top-2.5 @min-[640px]:top-[26px]" />
            <span className={`${LINE} left-(--rail) top-[26px] hidden h-px w-(--arm) @min-[640px]:block`} />

            <div className="mb-3 flex flex-col gap-1 @min-[640px]:absolute @min-[640px]:left-0 @min-[640px]:top-4 @min-[640px]:mb-0">
              <p className="text-base font-semibold leading-5 text-[#111614]">{stage.question}</p>
              <p className="text-xs leading-4 text-[#141a18bd]">{stage.when}</p>
            </div>

            <div className="flex flex-col gap-2">
              <CityCard status={stage.status}>
                <ProgressBar met={stage.met} />
                <div className="flex items-center justify-between gap-2">
                  <Count value={stage.count} after="of 5,000" />
                  <p className="text-xs font-semibold leading-4 text-[#141a18bd]">{stage.left}</p>
                </div>
              </CityCard>
              <div className={`flex items-start gap-3 rounded-[14px] border bg-clip-padding p-[15px] ${stage.note.style}`}>
                <Image src={stage.note.icon} alt="" width={24} height={24} unoptimized className="shrink-0" />
                <p className="text-[13px] leading-5 text-[#141a18bd]">
                  <strong className="font-bold text-[#111614]">{stage.note.lead}</strong> {stage.note.text}
                </p>
              </div>
            </div>
          </div>
        ))}

        <div className="relative grid gap-6 pl-[calc(var(--rail)+var(--arm))] @min-[640px]:grid-cols-2 @min-[640px]:gap-[17px] @min-[640px]:pl-0 @min-[640px]:pt-4">
          {/* The split: from the middle of one outcome to the middle of the other */}
          <div className="absolute -top-3 left-[calc((100%-17px)/4)] right-[calc((100%-17px)/4)] hidden h-5 border-x border-t border-[#141a1857] @min-[640px]:block">
            <Dot className="-left-[0.5px] top-full" />
            <Dot className="left-[calc(100%+0.5px)] top-full" />
          </div>
          {OUTCOMES.map((o, i) => (
            <div key={o.status} className="relative flex flex-col gap-2">
              {i === 0 && (
                <span className={`${LINE} -bottom-8 right-[calc(100%+var(--arm)-1px)] top-2 w-px @min-[640px]:hidden`} />
              )}
              <Dot className="left-[calc(0.5px-var(--arm))] top-2 @min-[640px]:hidden" />
              <p className="text-xs leading-4 text-[#141a18bd]">{o.when}</p>
              <CityCard status={o.status}>
                <div className="flex flex-col gap-1">
                  <p className="text-base font-semibold leading-5 text-[#111614]">{o.title}</p>
                  <p className="text-xs leading-4 text-[#141a18bd]">{o.body}</p>
                </div>
              </CityCard>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Approach 05: Design for uncertainty ─────────────────────────────────────

export default function UncertaintyContent() {
  return (
    <>
      <Goals goals={GOALS} />
      <WaitDiagram />
      <Tiles tiles={TILES} />
      <Note
        title="A no is still an answer"
        body="Silence would cost more trust than bad news. When a show falls through, fans hear it plainly and get their vote back for the next one."
      />
    </>
  );
}
