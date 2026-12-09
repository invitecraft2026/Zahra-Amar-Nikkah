import { motion } from "framer-motion";
import { wedding } from "@/config/wedding";

// 👉 Replace src/assets/hero-section-image.jpg with the new maroon and gold image
import floralBackground from "@/assets/hero-section-image.jpg";

/**
 * IMAGE GEOMETRY (measured on the 1438 x 2576 image)
 * The text is placed in % of the image and sized in cqw (1cqw = 1% of the
 * image width), so it always stays inside the oval on every screen.
 * If you swap the image, re-measure and only change the numbers below.
 */
const IMG_W = 1438;
const IMG_H = 2576;

const OVAL_CX = 722; // horizontal center of the oval
const OVAL_CY = 1065; // vertical center of the oval
const STRIP_START = 2194; // where the flat strip at the bottom begins

/** Website background color: the bottom of the image fades into this */
const PAGE_BG = "#f2ebe1";

/** Text colors (maroon, bronze, gold) */
const MAROON = "#4d1f29";
const BRONZE = "#5a3a2a";
const GOLD = "#8a6a1c";

/**
 * BOTTOM FADE (in % of the image height)
 */
const FADE_START = 74;
const FADE_END = 92;

const bottomFade = `linear-gradient(to bottom, #000 0%, #000 ${FADE_START}%, transparent ${FADE_END}%)`;

/** Small Islamic eight-point star with lines on both sides */
function StarDivider() {
  return (
    <div
      className="flex items-center justify-center"
      style={{ gap: "2cqw", marginTop: "1.6cqw", color: GOLD }}
      aria-hidden="true"
    >
      <span
        className="block bg-current opacity-60"
        style={{ height: "1px", width: "9cqw" }}
      />
      <svg
        viewBox="0 0 24 24"
        style={{ width: "3.2cqw", height: "3.2cqw" }}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
      >
        <rect x="5" y="5" width="14" height="14" />
        <rect
          x="5"
          y="5"
          width="14"
          height="14"
          transform="rotate(45 12 12)"
        />
      </svg>
      <span
        className="block bg-current opacity-60"
        style={{ height: "1px", width: "9cqw" }}
      />
    </div>
  );
}

export function HeroSection({ start }: { start: boolean }) {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ backgroundColor: PAGE_BG }}
    >
      {/* Image + everything on it share one box, so positions stay exact */}
      <div
        className="relative mx-auto w-full max-w-[560px]"
        style={{ containerType: "inline-size" }}
      >
        {/* Background image: full clarity, only the bottom edge fades out */}
        <img
          src={floralBackground}
          alt=""
          draggable={false}
          className="pointer-events-none block h-auto w-full select-none"
          style={{
            WebkitMaskImage: bottomFade,
            maskImage: bottomFade,
          }}
        />

        {/* Title block: centered inside the oval */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{
            opacity: start ? 1 : 0,
            y: start ? 0 : 16,
          }}
          transition={{
            duration: 0.9,
            delay: 0.35,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute flex flex-col items-center text-center"
          style={{
            left: `${(OVAL_CX / IMG_W) * 100}%`,
            top: `${(OVAL_CY / IMG_H) * 100}%`,
            width: "56cqw",
            translate: "-50% -50%",
          }}
        >
          {/* Bismillah */}
          <p
            dir="rtl"
            lang="ar"
            className="leading-[1.6]"
            style={{
              fontFamily: '"Amiri", "Scheherazade New", serif',
              fontSize: "6.4cqw",
              color: MAROON,
            }}
          >
            بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
          </p>

          <p
            className="font-medium italic tracking-wide"
            style={{
              fontSize: "max(7px, 1.9cqw)",
              marginTop: "0.6cqw",
              color: BRONZE,
            }}
          >
            Bismillah-ir-Rahman-ir-Raheem
          </p>

          <StarDivider />
{/* 
          <p
            className="font-medium uppercase tracking-luxe"
            style={{
              fontSize: "max(8px, 2.1cqw)",
              marginTop: "3cqw",
              color: GOLD,
            }}
          >
            {wedding.welcomeLine}
          </p> */}

                    <h1
            className="font-script whitespace-nowrap leading-[1.05]"
            style={{
              fontSize: "7cqw",
              marginTop: "4cqw",
              color: MAROON,
            }}
          >
            {wedding.welcomeTitle}
          </h1>

          <p
            className="font-medium italic tracking-wide"
            style={{
              fontSize: "max(9px, 2.6cqw)",
              marginTop: "0.8cqw",
              color: BRONZE,
            }}
          >
            {wedding.welcomeJoin}
          </p>

          <div
            className="flex flex-col items-center"
            style={{ marginTop: "2cqw" }}
          >
            {/* Bride: full name */}
            <h2
              className="font-script whitespace-nowrap leading-none"
              style={{ fontSize: "6.4cqw", color: MAROON }}
            >
              {wedding.bride.fullName}
            </h2>

            {wedding.bride.parents && (
              <p
                className="text-balance mx-auto font-medium italic leading-snug"
                style={{
                  fontSize: "max(8px, 2.1cqw)",
                  marginTop: "1.4cqw",
                  maxWidth: "40cqw",
                  color: BRONZE,
                }}
              >
                {wedding.bride.parents}
              </p>
            )}

            <span
              className="font-script"
              style={{
                fontSize: "5cqw",
                margin: "1.4cqw 0 0.4cqw",
                color: GOLD,
              }}
            >
              &amp;
            </span>

            {/* Groom: full name */}
            <h2
              className="font-script whitespace-nowrap leading-none"
              style={{ fontSize: "6.4cqw", color: MAROON }}
            >
              {wedding.groom.fullName}
            </h2>

            {wedding.groom.parents && (
              <p
                className="text-balance mx-auto font-medium italic leading-snug"
                style={{
                  fontSize: "max(8px, 2.1cqw)",
                  marginTop: "1.4cqw",
                  maxWidth: "40cqw",
                  color: BRONZE,
                }}
              >
                {wedding.groom.parents}
              </p>
            )}
          </div>
        </motion.div>

        {/* Scroll hint: sits in the faded area at the bottom of the image */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: start ? 1 : 0 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="absolute inset-x-0 flex flex-col items-center"
          style={{
            top: `${((STRIP_START + 90) / IMG_H) * 100}%`,
          }}
        >
          <p
            className="font-medium uppercase tracking-[0.28em]"
            style={{ fontSize: "max(8px, 2cqw)", color: BRONZE }}
          >
            Scroll to discover
          </p>

          <motion.svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            style={{
              width: "max(14px, 4cqw)",
              height: "max(14px, 4cqw)",
              marginTop: "1cqw",
              color: GOLD,
            }}
            animate={start ? { y: [0, 6, 0] } : { y: 0 }}
            transition={{
              duration: 1.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <path
              d="M6 9l6 6 6-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.svg>
        </motion.div>
      </div>
    </section>
  );
}