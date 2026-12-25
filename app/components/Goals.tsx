function BulletIcon() {
  return (
    <svg className="shrink-0" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="6.5" stroke="#1a1a1a" />
      <circle cx="8" cy="8" r="0.89" stroke="#1a1a1a" />
    </svg>
  );
}

export default function Goals({ goals }: { goals: string[] }) {
  return (
    <div className="bg-white p-7 flex flex-col gap-3">
      <p className="text-xs font-medium uppercase tracking-[1.2px] leading-4 text-[#6b7280]">Goals</p>
      <ul className="flex flex-col gap-2">
        {goals.map((g) => (
          <li key={g} className="flex gap-2 items-center">
            <BulletIcon />
            <span className="text-base font-medium leading-[26px] text-[#50617a]">{g}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
