import type { ReactNode } from "react";
import Image from "next/image";
import { Note, Tiles, openSans } from "./ApproachParts";
import Goals from "./Goals";

const GOALS = [
  "Keep one count across every screen",
  "Let each screen lead to the next step",
  "Tie every status to a clear rule",
  "Make room for new cities without new screens",
];

const TILES = [
  {
    icon: "/tootoot/icons/one-count.svg",
    width: 24,
    height: 24,
    title: "One count, many sizes",
    body: "The count belongs to an artist and a city. A card, a pin and a progress bar are different views of the same number.",
  },
  {
    icon: "/tootoot/icons/next-step.svg",
    width: 25,
    height: 24,
    title: "Always a next step",
    body: "The map leads to a city, the city to a vote, and the vote to an invite that brings in the next fan.",
  },
];

// ─── Tootoot app UI, redrawn from the app's components ───────────────────────

const STATUS_STYLES = {
  Gathering: "bg-[#0089cf1a] border-[#0272ac59] text-[#0272ac]",
  "Demand met": "bg-[#a87a001f] border-[#966c0061] text-[#856000]",
  Confirmed: "bg-[#26af611f] border-[#0e7c444d] text-[#0e7c44]",
  "On sale": "bg-[#26af61] border-transparent text-white",
  Expired: "bg-[#e84b3a1a] border-[#c4352466] text-[#c43524]",
};

type Status = keyof typeof STATUS_STYLES;

function StatusPill({ status }: { status: Status }) {
  return (
    <span
      className={`inline-block shrink-0 rounded-full border bg-clip-padding px-[9px] py-[5px] text-[9px] font-bold leading-[11px] tracking-[0.12em] uppercase whitespace-nowrap ${STATUS_STYLES[status]}`}
    >
      {status}
    </span>
  );
}

function ProgressBar() {
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-[#141a181f]">
      <div className="h-full w-[65%] rounded-full bg-linear-to-r from-[#1e9c55] to-[#33d577]" />
    </div>
  );
}

function Count({ after }: { after: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <Image src="/tootoot/icons/tootoot.svg" alt="" width={20} height={20} unoptimized />
      <span className="text-[13px] font-bold leading-4 text-[#111614]">3,234</span>
      <span className="text-xs leading-4 text-[#141a18bd]">{after}</span>
    </div>
  );
}

const PINS = [
  { city: "London", count: "3.2k", color: "bg-[#26af61] text-white" },
  { city: "Prague", count: "1.2k", color: "bg-[#0089cf] text-white" },
  { city: "Vienna", count: "5.2k", color: "bg-[#f2bc12] text-[#111614]" },
];

const SCREENS: { label: string; card: ReactNode }[] = [
  {
    label: "Trending",
    card: (
      <div className="flex items-center gap-3.5">
        <Image
          src="/tootoot/st-avatar-foofighters.png"
          alt=""
          width={62}
          height={62}
          unoptimized
          className="size-11 shrink-0 rounded-full @min-[320px]:size-[62px]"
        />
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5">
            <div className="flex min-w-0 flex-col gap-0.5">
              <p className="text-base font-semibold leading-5 text-[#111614]">Foo Fighters</p>
              <p className="text-xs leading-4 text-[#141a18bd]">O2 Academy Brixton</p>
            </div>
            <StatusPill status="Gathering" />
          </div>
          <ProgressBar />
          <Count after="· 1,766 to go" />
        </div>
      </div>
    ),
  },
  {
    label: "Artist page",
    card: (
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
          <div className="flex items-center gap-2.5">
            <p className="text-base font-semibold leading-5 text-[#111614]">London</p>
            <StatusPill status="Gathering" />
          </div>
          <p className="text-xs leading-4 text-[#141a18bd]">O2 Academy Brixton</p>
        </div>
        <ProgressBar />
        <div className="flex items-center justify-between gap-2">
          <Count after="of 5,000" />
          <p className="text-xs font-semibold leading-4 text-[#141a18bd]">1,766 to go</p>
        </div>
      </div>
    ),
  },
  {
    label: "Demand map",
    card: (
      <div className="flex items-center justify-between px-2">
        {PINS.map((pin) => (
          <div key={pin.city} className="flex flex-col items-center gap-1.5 @min-[400px]:flex-row @min-[400px]:gap-2.5">
            <span
              className={`flex size-11 items-center justify-center rounded-full text-[13px] font-bold leading-4 ${pin.color}`}
            >
              {pin.count}
            </span>
            <span className="text-[14.5px] font-semibold leading-[18px] text-[#111614]">{pin.city}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    label: "Vote confirmed",
    card: (
      <div className="flex flex-col gap-1">
        <p className="text-base font-semibold leading-5 text-[#111614]">Your tootoot is in</p>
        <p className="text-xs leading-4 text-[#141a18bd]">1,766 to go before we take London to a promoter.</p>
      </div>
    ),
  },
];

const LINE = "absolute bg-[#141a1857]";

/**
 * One vote on the left, four screens on the right, joined by a line. --arm is the
 * distance from the vertical line to the cards. When the column is narrow, the vote
 * moves on top and the line runs down the left edge.
 */
function VoteDiagram() {
  return (
    <div className="@container">
      <div
        role="img"
        aria-label="One vote for Foo Fighters in London updates four screens: the trending list, the artist page, the demand map and the vote confirmation. All of them show the same count, 3,234 of 5,000."
        className={`${openSans.className} flex flex-col gap-6 py-6 font-normal [--arm:12px] @min-[640px]:flex-row @min-[640px]:items-center @min-[640px]:gap-[calc(var(--arm)*2)] @min-[640px]:[--arm:32px] @min-[780px]:px-[17px] @min-[780px]:[--arm:64px]`}
      >
        <div className="relative z-10 flex w-[210px] shrink-0 flex-col gap-4">
          <div className="flex flex-col gap-1">
            <p className="text-base font-semibold leading-5 text-[#111614]">One vote</p>
            <p className="text-xs leading-4 text-[#141a18bd]">Foo Fighters · London · 4 tickets</p>
          </div>
          <div className="relative">
            <div className="flex h-[50px] items-center justify-center rounded-full bg-linear-to-b from-[#2fc46d] to-[#1e9c55] text-sm font-bold leading-[18px] tracking-[0.05em] text-white uppercase shadow-[0_14px_32px_-10px_#26af61b3]">
              Add your tootoot
            </div>
            <span className={`${LINE} hidden left-full top-1/2 h-px w-(--arm) @min-[640px]:block`} />
          </div>
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-6 pl-6 @min-[640px]:pl-0">
          {SCREENS.map((screen, i) => (
            <div key={screen.label} className="flex flex-col gap-2">
              <p className="text-xs leading-4 text-[#141a18bd]">{screen.label}</p>
              <div className="relative">
                {/* Line up to the previous card (or to the button, when the vote is on top) */}
                <span
                  className={`${LINE} right-[calc(100%+var(--arm))] bottom-1/2 w-px ${i === 0 ? "-top-14 @min-[640px]:hidden" : "-top-6"}`}
                />
                {/* Line down to the next card */}
                {i < SCREENS.length - 1 && (
                  <span className={`${LINE} right-[calc(100%+var(--arm))] top-1/2 -bottom-6 w-px`} />
                )}
                {/* Arm to this card, with a dot at the end */}
                <span className={`${LINE} right-full top-1/2 h-px w-(--arm)`} />
                <span className="absolute left-[-3px] top-1/2 z-10 size-[5px] -translate-y-[2px] rounded-full bg-[#141a18bd]" />
                <div className="@container rounded-[18px] border border-[#141a181f] bg-white bg-clip-padding p-[15px]">
                  {screen.card}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Status rules ────────────────────────────────────────────────────────────

const RULES: { event: string; status: Status; result: string }[] = [
  { event: "A fan votes", status: "Gathering", result: "The count goes up and the green bar grows" },
  { event: "The city reaches its target", status: "Demand met", result: "The bar turns yellow while a promoter reviews" },
  { event: "A promoter says yes", status: "Confirmed", result: "Venue and date are locked" },
  { event: "Tickets go live", status: "On sale", result: "Fans can buy, and are charged for the first time" },
  { event: "No promoter takes it", status: "Expired", result: "Fans are told, and nothing is charged" },
];

const RULE_COLUMNS = "sm:grid-cols-[270fr_170fr_387fr]";

function StatusRules() {
  return (
    <div className="py-6">
      <div className={`${openSans.className} overflow-hidden rounded-xl border border-[#141a181f] bg-white bg-clip-padding text-xs font-normal leading-4`}>
        <div className={`hidden sm:grid ${RULE_COLUMNS} h-[42px] items-center border-b border-[#141a181f] px-4 font-semibold text-[#111614]`}>
          <p>What happens</p>
          <p>Status</p>
          <p>What every screen shows</p>
        </div>
        <ul className="divide-y divide-[#141a181f]">
          {RULES.map((rule) => (
            <li
              key={rule.status}
              className={`grid grid-cols-[1fr_auto] ${RULE_COLUMNS} min-h-[52px] items-center gap-x-4 gap-y-1.5 px-4 py-3 sm:gap-x-0 sm:py-2`}
            >
              <p className="text-[#111614]">{rule.event}</p>
              <p>
                <StatusPill status={rule.status} />
              </p>
              <p className="col-span-2 text-[#141a18bd] sm:col-span-1">{rule.result}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// ─── Approach 03: System thinking ────────────────────────────────────────────

export default function SystemThinkingContent() {
  return (
    <>
      <Goals goals={GOALS} />
      <VoteDiagram />
      <Tiles tiles={TILES} />
      <StatusRules />
      <Note
        title="Made for the long wait"
        body="Demand takes weeks to build. Because every change follows a rule, a fan can close the app, come back later and still know where their vote stands."
      />
    </>
  );
}
