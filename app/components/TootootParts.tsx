import Image from "next/image";

// Tootoot app UI, redrawn from the app's components. Shared by the Approach diagrams.

const STATUS_STYLES = {
  Gathering: "bg-[#0089cf1a] border-[#0272ac59] text-[#0272ac]",
  "Demand met": "bg-[#a87a001f] border-[#966c0061] text-[#856000]",
  Confirmed: "bg-[#26af611f] border-[#0e7c444d] text-[#0e7c44]",
  "On sale": "bg-[#26af61] border-transparent text-white",
  Expired: "bg-[#e84b3a1a] border-[#c4352466] text-[#c43524]",
};

export type Status = keyof typeof STATUS_STYLES;

export function StatusPill({ status }: { status: Status }) {
  return (
    <span
      className={`inline-block shrink-0 rounded-full border bg-clip-padding px-[9px] py-[5px] text-[9px] font-bold leading-[11px] tracking-[0.12em] uppercase whitespace-nowrap ${STATUS_STYLES[status]}`}
    >
      {status}
    </span>
  );
}

/** Green while gathering, yellow and full once the target is met. */
export function ProgressBar({ met }: { met?: boolean }) {
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-[#141a181f]">
      <div
        className={`h-full rounded-full bg-linear-to-r ${met ? "from-[#d8a916] to-[#f9c82d]" : "w-[65%] from-[#1e9c55] to-[#33d577]"}`}
      />
    </div>
  );
}

export function Count({ value, after }: { value: string; after: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <Image src="/tootoot/icons/tootoot.svg" alt="" width={20} height={20} unoptimized />
      <span className="text-[13px] font-bold leading-4 text-[#111614]">{value}</span>
      <span className="text-xs leading-4 text-[#141a18bd]">{after}</span>
    </div>
  );
}

/** Color of the thin connector lines between app screens. */
export const LINE = "absolute bg-[#141a1857]";
