import Image from "next/image";
import { Open_Sans } from "next/font/google";

// Pieces shared by the inline Approach sections.

// The Tootoot app typeface, used only where app UI or type specimens are shown.
export const openSans = Open_Sans({ subsets: ["latin"], preload: false });

export type Tile = { icon: string; width: number; height: number; title: string; body: string };

export function Tiles({ tiles }: { tiles: Tile[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-10 py-6">
      {tiles.map((t) => (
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
  );
}

export function Note({ title, body }: { title: string; body: string }) {
  return (
    <div className="flex flex-col gap-4 max-w-[567px] py-6 sm:pr-4">
      <p className="text-lg font-semibold leading-7 text-[#1a1a1a]">{title}</p>
      <p className="text-base font-medium leading-[26px] text-[#6b7280]">{body}</p>
    </div>
  );
}
