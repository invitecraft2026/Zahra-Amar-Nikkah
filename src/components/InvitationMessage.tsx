import { wedding } from "@/config/wedding";

import { Reveal } from "./Reveal";

/** Gold Islamic arch with crescent, star and an eight-point star medallion */
function IslamicMotif() {
  return (
    <svg
      viewBox="0 0 200 230"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
      className="mx-auto w-40 text-[#a7833d] sm:w-48"
    >
      <defs>
        <mask id="arch-crescent-cut">
          <rect width="200" height="230" fill="white" />
          <circle cx="108" cy="94" r="15" fill="black" />
        </mask>
      </defs>

      {/* Double arch */}
      <path
        d="M22 218 V114 C22 68 100 46 100 6 C100 46 178 68 178 114 V218"
        strokeWidth="2"
      />
      <path
        d="M33 218 V116 C33 76 100 54 100 20 C100 54 167 76 167 116 V218"
        strokeWidth="1"
        opacity=".7"
      />

      {/* Crescent and star */}
      <circle
        cx="100"
        cy="96"
        r="18"
        fill="currentColor"
        stroke="none"
        mask="url(#arch-crescent-cut)"
      />
      <g transform="translate(116 92)" fill="currentColor" stroke="none">
        <rect x="-5" y="-5" width="10" height="10" />
        <rect x="-5" y="-5" width="10" height="10" transform="rotate(45)" />
      </g>

      {/* Eight-point star medallion */}
      <circle cx="100" cy="152" r="30" strokeWidth="1" />
      <circle cx="100" cy="152" r="25" strokeWidth=".7" opacity=".7" />
      <rect x="82" y="134" width="36" height="36" strokeWidth="1.4" />
      <rect
        x="82"
        y="134"
        width="36"
        height="36"
        strokeWidth="1.4"
        transform="rotate(45 100 152)"
      />
      <circle cx="100" cy="152" r="4" fill="currentColor" stroke="none" />
      <path
        d="M100 124 v-6 M100 186 v6 M72 152 h-6 M128 152 h6"
        strokeWidth="1.2"
      />
      <g fill="currentColor" stroke="none">
        <circle cx="100" cy="116" r="1.8" />
        <circle cx="100" cy="196" r="1.8" />
        <circle cx="60" cy="152" r="1.8" />
        <circle cx="140" cy="152" r="1.8" />
      </g>

      {/* Base line with small diamond */}
      <path d="M40 218 h120" strokeWidth="1.5" />
      <rect
        x="96"
        y="214"
        width="8"
        height="8"
        fill="currentColor"
        stroke="none"
        transform="rotate(45 100 218)"
      />
    </svg>
  );
}

export function InvitationMessage() {
  return (
    <section className="bg-[#f2ebe1] px-6 py-14 sm:py-24">
      <div className="mx-auto flex max-w-md flex-col items-center text-center">
        {/* Islamic arch motif */}
        <Reveal>
          <IslamicMotif />
        </Reveal>

        {/* Heading */}
        <Reveal delay={0.08}>
          <h3 className="mx-auto mt-6 max-w-[10em] text-3xl leading-[1.1] text-[#4d1f29] sm:text-4xl">
            {wedding.welcomeLine}
          </h3>
        </Reveal>

        {/* Invitation text */}
        {wedding.invitationMessage && (
          <Reveal delay={0.14}>
            <p className="mx-auto mt-6 max-w-sm text-[0.95rem] leading-[1.8] text-[#513640] sm:text-base">
              {wedding.invitationMessage}
            </p>
          </Reveal>
        )}

        {/* Bride's name, with her parents underneath */}
        <Reveal delay={0.2}>
          <div className="mt-5">
            <p className="font-script text-4xl leading-tight text-[#4d1f29] sm:text-5xl">
              {wedding.bride.fullName}
            </p>

            {wedding.bride.parentsNames && (
              <div className="mt-4">
                <p className="text-[0.7rem] font-medium uppercase tracking-[0.24em] text-[#a7833d]">
                  {wedding.bride.parentsLabel}
                </p>

                {/* Bold look: script font plus a thin stroke (the font has no bold weight) */}
                <p className="font-script mx-auto mt-1 max-w-xs text-[1.7rem] leading-snug text-[#4d1f29] [-webkit-text-stroke:0.5px_currentColor] sm:text-[2rem]">
                  {wedding.bride.parentsNames}
                </p>
              </div>
            )}
          </div>
        </Reveal>

        {/* Quranic verse in English */}
        <Reveal delay={0.26}>
          <figure className="mx-auto mt-8 max-w-sm">
            <blockquote className="font-serif text-lg italic leading-relaxed text-[#702b3b] sm:text-xl">
              “{wedding.quote}”
            </blockquote>
            <figcaption className="mt-3 text-[0.65rem] font-medium uppercase tracking-[0.24em] text-[#a7833d]">
              {wedding.quoteSource}
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}