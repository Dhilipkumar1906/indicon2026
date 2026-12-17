import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const reels = [
  {
    id: "DhCwrJ1Nl7K",
    title: "INDICON 2026 – HIGHLIGHT 1",
  },
  {
    id: "DhA072nN8sR",
    title: "INDICON 2026 – HIGHLIGHT 2",
  },
];

export default function IndiconMotion() {
  const [showSidePopup, setShowSidePopup] = useState(false);
  const [showPlayer, setShowPlayer] = useState(false);
  const [activeReel, setActiveReel] = useState(0);

  useEffect(() => {
    // 1.2 seconds-la right side-la irundhu smooth-a slide aagi varum
    const timer = setTimeout(() => {
      setShowSidePopup(true);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  const openPlayer = () => {
    setActiveReel(0);
    setShowSidePopup(false);
    setShowPlayer(true);
  };

  return (
    <>
      {/* RIGHT-SIDE SLIDE-IN POPUP */}
      <AnimatePresence>
        {showSidePopup && (
          <motion.div
            initial={{ opacity: 0, x: 420 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 420 }}
            transition={{ type: "spring", stiffness: 120, damping: 20 }}
            className="fixed bottom-6 right-4 sm:right-6 z-[9998] w-[calc(100vw-2rem)] max-w-[370px] overflow-hidden rounded-2xl border border-[#F4D03F]/45 bg-gradient-to-br from-[#4A0012] via-[#5C0619] to-[#260009] text-white shadow-[0_20px_60px_rgba(0,0,0,0.55)] backdrop-blur-xl"
          >
            {/* Top Gold Accent Bar */}
            <div className="h-1 w-full bg-gradient-to-r from-[#C89B00] via-[#F4D03F] to-[#C89B00]" />

            <div className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  {/* Pulsing Play Icon */}
                  <div className="relative flex-shrink-0">
                    <span className="absolute inset-0 rounded-full bg-[#F4D03F] opacity-40 blur-md animate-pulse" />
                    <button
                      onClick={openPlayer}
                      aria-label="Play INDICON in Motion"
                      className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-tr from-[#FFF9E8] to-[#F4D03F] text-lg text-[#4A0012] shadow-md transition-transform hover:scale-105"
                    >
                      ▶
                    </button>
                  </div>

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#F4D03F]">
                      Special Highlights
                    </p>
                    <h3 className="mt-0.5 font-['Playfair_Display'] text-xl font-bold text-white">
                      INDICON <span className="text-[#F4D03F]">in Motion</span>
                    </h3>
                  </div>
                </div>

                {/* Close Button */}
                <button
                  onClick={() => setShowSidePopup(false)}
                  aria-label="Close popup"
                  className="rounded-full p-1.5 text-white/50 transition hover:bg-white/10 hover:text-white"
                >
                  ✕
                </button>
              </div>

              <p className="mt-3.5 text-xs sm:text-sm leading-relaxed text-white/80">
                Experience the energy, innovation, and unforgettable moments of IEEE INDICON 2026.
              </p>

              {/* Action Buttons */}
              <div className="mt-5 flex items-center gap-2.5">
                <button
                  onClick={openPlayer}
                  className="flex-1 rounded-xl bg-[#F4D03F] px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#4A0012] shadow-md transition hover:bg-[#ffe066] hover:scale-[1.02]"
                >
                  View More →
                </button>
                <button
                  onClick={() => setShowSidePopup(false)}
                  className="rounded-xl border border-white/20 px-4 py-2.5 text-xs font-semibold text-white/75 transition hover:border-white/40 hover:text-white"
                >
                  Later
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* REEL PLAYER MODAL */}
      <AnimatePresence>
        {showPlayer && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-6"
            onClick={() => setShowPlayer(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ type: "spring", stiffness: 220, damping: 24 }}
              className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#D4AF37]/40 bg-[#4A0012] shadow-2xl sm:flex-row"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setShowPlayer(false)}
                className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-[#F4D03F] hover:text-[#4A0012]"
                aria-label="Close video"
              >
                ✕
              </button>

              {/* VIDEO */}
              <div className="flex flex-1 items-center justify-center bg-black p-2 sm:p-5">
                <iframe
                  key={reels[activeReel].id}
                  src={`https://www.instagram.com/reel/${reels[activeReel].id}/embed/`}
                  title={reels[activeReel].title}
                  className="h-[60vh] w-full max-w-[400px] rounded-lg border-0 sm:h-[72vh]"
                  allowFullScreen
                  allow="autoplay; encrypted-media"
                />
              </div>

              {/* VIDEO DETAILS */}
              <div className="flex w-full flex-col justify-center p-6 sm:w-72 sm:p-8">
                <p className="text-xs uppercase tracking-[0.28em] text-[#D4AF37]">
                  Experience the Moments
                </p>

                <h3 className="mt-2 font-['Playfair_Display'] text-2xl font-bold text-[#F4D03F]">
                  INDICON in Motion
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  Explore the highlights of IEEE INDICON 2026.
                </p>

                <div className="mt-6 flex flex-col gap-3">
                  {reels.map((reel, index) => (
                    <button
                      key={reel.id}
                      onClick={() => setActiveReel(index)}
                      className={`rounded-xl border px-4 py-3.5 text-left transition ${
                        activeReel === index
                          ? "border-[#F4D03F] bg-[#F4D03F] text-[#4A0012]"
                          : "border-white/20 text-white hover:border-[#F4D03F]"
                      }`}
                    >
                      <span className="block text-[11px] font-bold opacity-75">
                        REEL 0{index + 1}
                      </span>
                      <span className="mt-0.5 block text-sm font-semibold">
                        {reel.title}
                      </span>
                    </button>
                  ))}
                </div>

                <a
                  href={`https://www.instagram.com/reel/${reels[activeReel].id}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 text-center text-sm font-medium text-[#F4D03F] underline underline-offset-4 hover:text-white"
                >
                  Watch on Instagram ↗
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PERMANENT SECTION – PLACE BELOW ABOUT */}
      <section
        id="indicon-in-motion"
        className="bg-[#F8F5ED] px-5 py-16 sm:px-8 md:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#A77A20]">
              Experience the Moments
            </p>

            <h2 className="font-['Playfair_Display'] text-3xl font-bold text-[#4A0012] sm:text-4xl md:text-5xl">
              INDICON <span className="text-[#A77A20]">in Motion</span>
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-gray-600 sm:text-base">
              Discover the energy, innovation and experiences of INDICON 2026.
            </p>
          </div>

          <div className="grid grid-cols-1 justify-items-center gap-8 md:grid-cols-2 md:gap-10">
            {reels.map((reel) => (
              <div
                key={reel.id}
                className="w-full max-w-[400px] overflow-hidden rounded-2xl border border-[#D4AF37]/40 bg-white shadow-lg transition duration-500 hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="flex items-center justify-between border-b border-[#D4AF37]/30 px-5 py-4">
                  <div>
                    <p className="text-sm font-bold text-[#4A0012]">
                      {reel.title}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      IEEE INDICON 2026
                    </p>
                  </div>
                  <span className="text-xl text-[#A77A20]">✦</span>
                </div>

                <iframe
                  src={`https://www.instagram.com/reel/${reel.id}/embed/`}
                  title={reel.title}
                  className="w-full border-0"
                  height="580"
                  loading="lazy"
                  allowFullScreen
                  allow="encrypted-media"
                />
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-full bg-[#4A0012] px-7 py-3 text-sm font-semibold text-[#F4D03F] transition hover:scale-105 hover:bg-[#6A1028]"
            >
              Follow us on Instagram ↗
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
