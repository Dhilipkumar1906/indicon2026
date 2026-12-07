
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  MapPin,
  Phone,
  Mail,
  FileText,
} from "lucide-react";

const pdfLink =
  "https://ieeeindiancouncil.org/wp-content/uploads/sites/149/2026/12/IC_Award_2026-1.pdf";

export default function ICAwards() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#F8F5ED] text-[#4A0012]">

      {/* HERO */}
      <section className="px-4 sm:px-6 md:px-10 pt-28 sm:pt-32 pb-12 sm:pb-16">
        <div className="max-w-[1200px] mx-auto">

          <div className="flex flex-wrap items-center gap-2 text-[10px] sm:text-xs text-[#8B7778] mb-6 sm:mb-7">
            <span>IEEE INDICON 2026</span>
            <span>/</span>
            <span className="text-[#A77A20] font-semibold">IC Awards</span>
          </div>

          <div className="relative overflow-hidden rounded-xl sm:rounded-2xl bg-[#4A0012] text-white px-5 py-10 sm:px-8 sm:py-12 md:px-14 md:py-16">

            <div className="absolute -right-28 -top-20 w-56 h-56 sm:w-80 sm:h-80 rounded-full border border-[#F4D03F]/20 pointer-events-none" />
            <div className="absolute -right-16 -top-12 w-40 h-40 sm:w-60 sm:h-60 rounded-full border border-[#F4D03F]/20 pointer-events-none" />

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="relative z-10 max-w-3xl"
            >
              <div className="flex flex-wrap items-center gap-2 text-[#F4D03F] text-[10px] sm:text-xs font-bold tracking-[0.18em] sm:tracking-[0.25em] mb-5 sm:mb-6">
                <Award size={17} />
                IEEE INDIA COUNCIL
              </div>

              <h1 className="font-serif text-4xl min-[400px]:text-5xl sm:text-6xl md:text-7xl leading-[1.1]">
                Celebrating
                <br />
                <span className="italic text-[#F4D03F]">
                  Excellence.
                </span>
              </h1>

              <p className="text-white/70 text-sm sm:text-base leading-7 sm:leading-8 mt-5 sm:mt-6 max-w-2xl">
                Recognising outstanding contributions, leadership,
                innovation and service through the IEEE India Council
                Awards 2026.
              </p>

              <p className="text-[#F4D03F] text-[10px] sm:text-xs font-bold tracking-[0.2em] mt-6 sm:mt-7">
                IEEE INDICON 2026
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SHORTLISTED NOMINEES */}
      <section className="px-4 sm:px-6 md:px-10 py-12 sm:py-16">
        <div className="max-w-[1100px] mx-auto">

          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
            <p className="text-[#A77A20] text-[10px] sm:text-xs tracking-[0.2em] sm:tracking-[0.3em] font-bold">
              OFFICIAL ANNOUNCEMENT
            </p>

            <h2 className="font-serif text-3xl min-[400px]:text-4xl md:text-6xl mt-4 leading-tight">
              Shortlisted
              <span className="italic text-[#A77A20]"> Nominees</span>
            </h2>

            <p className="text-[#76666A] text-sm sm:text-base leading-7 mt-4 sm:mt-5 px-1">
              Explore the official shortlisted nominees for the
              IEEE India Council Awards 2026.
            </p>
          </div>

          <div className="bg-white border border-[#E5D9C2] rounded-xl sm:rounded-2xl p-5 sm:p-8 md:p-12 text-center shadow-sm">

            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#F4D03F]/20 flex items-center justify-center mx-auto mb-5 sm:mb-6">
              <FileText size={27} className="text-[#A77A20]" />
            </div>

            <h3 className="font-serif text-xl sm:text-2xl md:text-3xl leading-snug">
              IEEE India Council Award 2026
            </h3>

            <p className="text-[#76666A] text-xs sm:text-sm mt-3">
              Shortlisted Nominees' Dashboard
            </p>

            <a
              href={pdfLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 sm:gap-3 mt-7 sm:mt-8 px-5 sm:px-7 py-3.5 sm:py-4 rounded-full bg-[#4A0012] text-white text-xs sm:text-sm font-bold hover:bg-[#6A1028] transition-all"
            >
              View Shortlisted Nominees
              <ArrowUpRight size={17} />
            </a>

            <p className="text-[10px] sm:text-xs text-[#A79A87] mt-4">
              Opens the official PDF document in a new tab.
            </p>
          </div>
        </div>
      </section>

      {/* VENUE DETAILS */}
      <section className="bg-[#EFE8D9] px-4 sm:px-6 md:px-10 py-14 sm:py-20">
        <div className="max-w-[1100px] mx-auto">

          <div className="mb-7 sm:mb-10">
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl italic text-[#4A0012]">
              Venue Details
            </h2>
          </div>

          <div className="bg-[#4A0012] text-white rounded-xl sm:rounded-2xl overflow-hidden">

            <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-8 md:gap-10 items-start md:items-center p-6 sm:p-8 md:p-12">

              {/* HOTEL ADDRESS */}
              <div className="min-w-0">

                <div className="flex items-center gap-3 text-[#F4D03F] mb-5 sm:mb-6">
                  <MapPin size={20} className="shrink-0" />
                  <span className="text-[10px] sm:text-xs tracking-[0.2em] font-bold">
                    OFFICIAL VENUE
                  </span>
                </div>

                <h3 className="font-serif text-3xl sm:text-4xl md:text-5xl">
                  Accord Chrome
                </h3>

                <p className="text-white/65 text-sm sm:text-base leading-7 sm:leading-8 mt-4 sm:mt-5">
                  7, CLC Works Road, 3rd Gate,
                  <br className="hidden sm:block" />
                  Chromepet, Chennai – 600 044.
                </p>
              </div>

              {/* CONTACT DETAILS */}
              <div className="w-full min-w-0 md:border-l border-t md:border-t-0 border-[#F4D03F]/30 pt-7 md:pt-0 md:pl-8 lg:pl-10">

                <p className="text-[#F4D03F] text-[10px] sm:text-xs tracking-[0.2em] font-bold">
                  VENUE ENQUIRIES
                </p>

                <a
                  href="tel:+914466886688"
                  className="flex items-center gap-3 mt-5 text-sm sm:text-base text-white hover:text-[#F4D03F] transition-colors"
                >
                  <Phone size={17} className="shrink-0 text-[#F4D03F]" />
                  +91 44 6688 6688
                </a>

                <a
                  href="mailto:events.chrome@theaccordhotels.com"
                  className="flex items-start gap-3 mt-5 text-xs sm:text-sm text-white/80 hover:text-[#F4D03F] transition-colors"
                >
                  <Mail size={17} className="shrink-0 text-[#F4D03F] mt-0.5" />
                  <span className="min-w-0 break-all">
                    events.chrome@theaccordhotels.com
                  </span>
                </a>

                <a
                  href="https://www.theaccordhotels.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-6 sm:mt-7 text-[#F4D03F] text-xs sm:text-sm font-semibold hover:text-white transition-colors"
                >
                  Hotel Website
                  <ArrowUpRight size={17} />
                </a>
              </div>

            </div>

            <div className="h-1 bg-[#F4D03F]" />
          </div>
        </div>
      </section>

    </main>
  );
}
