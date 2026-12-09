import partyImg from "@/assets/dress-code.png";
import { wedding } from "@/config/wedding";

import { SectionHeading } from "./Ornament";
import { Reveal } from "./Reveal";

export function DressCode() {
  return (
    <section className="relative bg-[#f2ebe1] px-4 py-16 sm:px-6 sm:py-20">
      <div className="relative mx-auto max-w-md text-center">
        {/* <Reveal>
          <SectionHeading title="What to Wear" />
        </Reveal> */}

        <Reveal delay={0.1}>
          <img
            src={partyImg}
            alt="Wedding party in golden, cream, bronze and maroon attire"
            loading="lazy"
            width={1100}
            height={1459}
            className="mx-auto -mt-[18%] h-auto w-full mix-blend-multiply drop-shadow-[0_10px_18px_rgba(77,31,41,0.12)]"
          />
        </Reveal>

        <Reveal delay={0.2}>
          <div className="-mt-[4%]">
            {/* <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#a7833d] sm:text-base">
              {wedding.dressCode.style}
            </p> */}

            <p className="mx-auto mt-3 max-w-xs font-serif text-base italic leading-relaxed text-[#513640] sm:text-lg">
              {wedding.dressCode.description}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}