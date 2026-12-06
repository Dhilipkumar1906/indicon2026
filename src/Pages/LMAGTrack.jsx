
import React from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  MapPin,
  Coffee,
  Mic2,
  Users,
  Sparkles,
  ArrowRight,
} from "lucide-react";

import Navbar from "../components/Navbar";

// ========================================
// LMAG PROGRAMME DATA
// ========================================

const sessions = [
  {
    time: "09:30 – 10:00 AM",
    title: "LM Benefits",
    speaker: "Rajendra Asthana",
    location: "Delhi",
    category: "LIFE MEMBER INSIGHTS",
  },
  {
    time: "10:00 – 10:20 AM",
    title: "HAPPY HABITS",
    speaker: "Kannan Rajagopalan",
    location: "Hyderabad",
    category: "PERSONAL WELL-BEING",
  },
  {
    time: "10:20 – 10:40 AM",
    title: "AI Assisted Systems in C & C",
    speaker: "Srinivasan Vatsal*",
    location: "Chennai",
    category: "TECHNOLOGY",
  },
  {
    time: "10:40 – 11:00 AM",
    title: "How to be happy",
    speaker: "Sudhanshu Jamuar",
    location: "Delhi",
    category: "WELL-BEING",
  },
  {
    time: "11:15 – 11:35 AM",
    title: "Region Alignment",
    speaker: "Deepak Mathur",
    location: "Gujarat",
    category: "LEADERSHIP",
  },
  {
    time: "11:35 – 11:55 AM",
    title: "The Art of Networking",
    speaker: "Sunderesh Subramaniam",
    location: "Chennai",
    category: "PROFESSIONAL NETWORKING",
  },
  {
    time: "11:55 – 12:15 PM",
    title: "Networking for Success",
    speaker: "T S Rangarajan",
    location: "Chennai",
    category: "NETWORKING",
  },
  {
    time: "12:15 – 12:35 PM",
    title: "DC Microgrid",
    speaker: "R Ramanathan*",
    location: "Chennai",
    category: "ENERGY & TECHNOLOGY",
  },
  {
    time: "12:35 – 12:55 PM",
    title: "My journey to Life member",
    speaker: "M J Khurjekar",
    location: "Pune",
    category: "LIFE MEMBER JOURNEY",
  },
  {
    time: "12:55 – 01:15 PM",
    title: "Sleep - The forgotten Pillar of Good Health",
    speaker: "Koruthu Verughese",
    location: "Kerala",
    category: "HEALTH & WELLNESS",
  },
];

const morningSessions = sessions.slice(0, 4);
const afternoonSessions = sessions.slice(4);

// ========================================
// ANIMATION
// ========================================

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

// ========================================
// SESSION ROW COMPONENT
// ========================================

const SessionRow = ({ session, index }) => {
  return (
    <motion.div
      variants={fadeUp}
      className="group grid grid-cols-[42px_minmax(0,1fr)] md:grid-cols-[90px_minmax(0,1fr)_190px] gap-x-3 gap-y-4 sm:gap-x-5 md:gap-8 py-6 sm:py-8 border-b border-[#DED4BF] items-start"
    >
      {/* Number */}
      <div>
        <span className="font-serif text-3xl sm:text-4xl text-[#B58B32] group-hover:text-[#4A0012] transition-colors">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      {/* Main content */}
      <div>
        <p className="text-[10px] font-bold tracking-[0.22em] text-[#A77A20] mb-3">
          {session.category}
        </p>

        <h3 className="font-serif text-xl sm:text-2xl md:text-3xl text-[#4A0012] leading-snug break-words group-hover:translate-x-1 transition-transform duration-300">
          {session.title}
        </h3>

        <div className="flex items-start sm:items-center gap-2 mt-3 sm:mt-4 text-[#76666A] text-sm min-w-0">
          <Mic2 size={15} className="text-[#A77A20]" />
          <span className="text-base sm:text-lg font-bold text-[#4A0012] leading-snug break-words">
            {session.speaker}
          </span>
        </div>
      </div>

      {/* Time and location */}
      <div className="col-start-2 md:col-start-auto flex flex-col sm:flex-row md:flex-col gap-3 sm:gap-6 md:gap-4 md:border-l border-[#DED4BF] md:pl-6 min-w-0">

        <div>
          <p className="text-[9px] tracking-[0.2em] text-[#A77A20] font-bold mb-2">
            TIME
          </p>

          <div className="flex items-start sm:items-center gap-2 text-[#4A0012] text-xs sm:text-sm font-semibold leading-snug">
            <Clock3 size={14} />
            {session.time}
          </div>
        </div>

        <div>
          <p className="text-[9px] tracking-[0.2em] text-[#A77A20] font-bold mb-2">
            LOCATION
          </p>

          <div className="flex items-start sm:items-center gap-2 text-[#76666A] text-xs sm:text-sm">
            <MapPin size={14} className="text-[#A77A20]" />
            {session.location}
          </div>
        </div>

      </div>
    </motion.div>
  );
};

// ========================================
// MAIN PAGE
// ========================================

export default function LMAGTrack() {
  return (
    <main className="bg-[#F8F5ED] min-h-screen overflow-x-hidden text-[#4A0012]">

      <Navbar />

      {/* =================================
          01. EDITORIAL HERO
      ================================== */}

     

{/* =================================
    LMAG TRACK – WEBSITE INTEGRATED HERO
================================== */}

<section className="pt-24 sm:pt-28 md:pt-32 pb-12 sm:pb-16 px-4 sm:px-5 md:px-10">

  <div className="max-w-[1250px] mx-auto">

    {/* Breadcrumb */}
    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-[10px] sm:text-[11px] text-[#8B7778] mb-5 sm:mb-8">
      <span>IEEE INDICON 2026</span>
      <span>/</span>
      <span>Special Tracks</span>
      <span>/</span>
      <span className="text-[#A77A20] font-semibold">LMAG Track</span>
    </div>

    {/* Main Hero */}
    <div className="relative overflow-hidden rounded-2xl bg-[#4A0012] text-white">

      {/* Decorative elements */}
      <div className="absolute -right-24 -top-32 w-[400px] h-[400px] rounded-full border border-[#F4D03F]/15" />
      <div className="absolute -right-12 -top-20 w-[300px] h-[300px] rounded-full border border-[#F4D03F]/15" />

      <div className="relative z-10 grid lg:grid-cols-[1.2fr_.8fr] items-center gap-8 px-5 py-8 sm:px-7 sm:py-10 md:px-14 md:py-14">

        {/* Left */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >

          <div className="inline-flex items-center gap-2 border border-[#F4D03F]/40 rounded-full px-3 sm:px-4 py-2 mb-5 sm:mb-7 max-w-full">
            <span className="w-2 h-2 bg-[#F4D03F] rounded-full" />
            <span className="text-[#F4D03F] text-[8px] sm:text-[9px] md:text-[10px] tracking-[0.14em] sm:tracking-[0.22em] font-bold">
              SPECIAL TRACK · IEEE INDICON 2026
            </span>
          </div>

          <p className="text-[#F4D03F] text-[10px] sm:text-xs tracking-[0.2em] sm:tracking-[0.3em] font-bold mb-4">
            LIFE MEMBERS AFFINITY GROUP
          </p>

          <h1 className="font-serif text-4xl min-[390px]:text-5xl sm:text-6xl md:text-7xl leading-[1.05]">
            Experience.
            <br />
            <span className="italic text-[#F4D03F]">
              Wisdom.
            </span>
            <br />
            Inspiration.
          </h1>

          <p className="text-white/70 text-sm md:text-base leading-7 max-w-xl mt-5 sm:mt-6">
            Celebrating the experience and knowledge of
            IEEE Life Members through conversations,
            professional insights and meaningful connections.
          </p>

          <div className="flex flex-wrap items-center gap-3 mt-8">

            <a
              href="#lmag-programme"
              className="inline-flex items-center gap-3 bg-[#F4D03F] text-[#4A0012] px-6 py-3.5 rounded-full text-xs font-bold hover:bg-white transition-all duration-300"
            >
              Explore Programme
              <ArrowDown size={16} />
            </a>

            <span className="text-white/60 text-xs tracking-wider">
              18 DECEMBER 2026
            </span>

          </div>

        </motion.div>

        {/* Right – Compact identity panel */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative flex justify-center lg:justify-end"
        >

          <div className="w-full max-w-[340px] bg-white/[0.07] border border-white/15 rounded-xl p-5 sm:p-7 md:p-9 backdrop-blur-sm">

            <div className="flex justify-between items-center mb-8">
              <span className="text-[#F4D03F] text-[10px] tracking-[0.25em] font-bold">
                LMAG 2026
              </span>

              <Sparkles size={20} className="text-[#F4D03F]" />
            </div>

            <div className="font-serif text-7xl sm:text-[90px] md:text-[105px] leading-none text-[#F4D03F]">
              LM
            </div>

            <div className="w-full h-px bg-white/20 my-7" />

            <p className="text-white text-lg font-semibold">
              Life Members Affinity Group
            </p>

            <p className="text-white/55 text-xs leading-6 mt-3">
              Connect. Share knowledge. Inspire generations.
            </p>

            <div className="grid grid-cols-2 gap-4 mt-8">

              <div>
                <p className="text-[#F4D03F] text-2xl font-serif">10</p>
                <p className="text-white/50 text-[9px] tracking-widest mt-1">
                  SESSIONS
                </p>
              </div>

              <div>
                <p className="text-[#F4D03F] text-2xl font-serif">01</p>
                <p className="text-white/50 text-[9px] tracking-widest mt-1">
                  DAY
                </p>
              </div>

            </div>

          </div>

        </motion.div>

      </div>

    </div>

    {/* Bottom information strip */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 border-b border-[#D8CBAF] py-5 sm:py-6 mt-4 sm:mt-5">

      <div className="flex items-center gap-3">
        <CalendarDays className="text-[#A77A20]" size={19} />
        <div>
          <p className="text-[9px] text-[#A77A20] tracking-widest font-bold">
            DATE
          </p>
          <p className="text-xs text-[#4A0012] font-semibold mt-1">
            18 December 2026
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Clock3 className="text-[#A77A20]" size={19} />
        <div>
          <p className="text-[9px] text-[#A77A20] tracking-widest font-bold">
            PROGRAMME
          </p>
          <p className="text-xs text-[#4A0012] font-semibold mt-1">
            Special Track Sessions
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <MapPin className="text-[#A77A20]" size={19} />
        <div>
          <p className="text-[9px] text-[#A77A20] tracking-widest font-bold">
            VENUE
          </p>
          <p className="text-xs text-[#4A0012] font-semibold mt-1">
            Sri Sairam Engineering College
          </p>
        </div>
      </div>

    </div>

  </div>
</section>
      {/* =================================
          02. ABOUT LMAG
      ================================== */}

      <section className="bg-[#EFE8D9] py-14 sm:py-20 md:py-24 px-4 sm:px-6 md:px-12">

        <div className="max-w-[1150px] mx-auto grid md:grid-cols-[.7fr_1.3fr] gap-8 sm:gap-12 md:gap-24 items-start">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >

            <p className="text-[#A77A20] text-xs tracking-[0.3em] font-bold mb-6">
              ABOUT THE TRACK
            </p>

            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl leading-tight">
              Beyond
              <br />
              experience,
              <br />
              <span className="italic text-[#A77A20]">
                inspiration.
              </span>
            </h2>

          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="pt-2"
          >

            <p className="text-[#66575A] text-sm sm:text-base md:text-lg leading-7 sm:leading-9">
              The Life Members Affinity Group track provides
              a platform for experienced professionals and
              members to exchange ideas, share their journeys
              and explore emerging developments across
              technology, leadership and well-being.
            </p>

            <div className="grid grid-cols-3 gap-3 sm:gap-5 mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-[#D5C7A8]">

              <div>
                <h3 className="font-serif text-4xl md:text-5xl text-[#4A0012]">
                  10
                </h3>
                <p className="text-[9px] md:text-xs text-[#76666A] tracking-widest mt-2">
                  TALKS
                </p>
              </div>

              <div>
                <h3 className="font-serif text-4xl md:text-5xl text-[#4A0012]">
                  01
                </h3>
                <p className="text-[9px] md:text-xs text-[#76666A] tracking-widest mt-2">
                  DAY
                </p>
              </div>

              <div>
                <h3 className="font-serif text-4xl md:text-5xl text-[#4A0012]">
                  2026
                </h3>
                <p className="text-[9px] md:text-xs text-[#76666A] tracking-widest mt-2">
                  EDITION
                </p>
              </div>

            </div>

          </motion.div>

        </div>
      </section>

      {/* =================================
          03. PROGRAMME HEADER
      ================================== */}

      <section
        id="lmag-programme"
        className="px-4 sm:px-6 md:px-12 pt-16 sm:pt-20 md:pt-28 pb-10 sm:pb-12"
      >

        <div className="max-w-[1150px] mx-auto">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col md:flex-row justify-between md:items-end gap-8"
          >

            <div>

              <p className="text-[#A77A20] text-xs tracking-[0.3em] font-bold mb-6">
                THE DAY AT A GLANCE
              </p>

              <h2 className="font-serif text-4xl sm:text-5xl md:text-7xl text-[#4A0012]">
                Programme
                <br />
                <span className="italic text-[#A77A20]">
                  of the day.
                </span>
              </h2>

              <p className="text-[#76666A] text-sm leading-7 mt-6 max-w-xl">
                A thoughtfully curated series of talks,
                perspectives and experiences from
                accomplished professionals.
              </p>

            </div>

            <div className="border-l-2 border-[#B58B32] pl-6 py-2">

              <p className="text-[10px] text-[#A77A20] tracking-[0.25em] font-bold">
                FRIDAY
              </p>

              <h3 className="font-serif text-4xl text-[#4A0012] mt-2">
                18.12.2026
              </h3>

              <p className="text-xs text-[#76666A] mt-2">
                Sri Sairam Engineering College
              </p>

            </div>

          </motion.div>

        </div>
      </section>

      {/* =================================
          04. MORNING PROGRAMME
      ================================== */}

      <section className="px-4 sm:px-6 md:px-12 pb-12 sm:pb-16">

        <div className="max-w-[1150px] mx-auto">

          <div className="flex items-center gap-2 sm:gap-4 mb-5">

            <span className="text-[#A77A20] font-bold text-xs tracking-[0.3em]">
              PART 01
            </span>

            <div className="h-px bg-[#D8CBAF] flex-1" />

            <span className="text-[#76666A] text-[10px] tracking-widest">
              MORNING SESSIONS
            </span>

          </div>

          {morningSessions.map((session, index) => (
            <SessionRow
              key={session.title}
              session={session}
              index={index}
            />
          ))}

        </div>
      </section>

      {/* =================================
          05. TEA BREAK
      ================================== */}

      <section className="px-4 sm:px-6 md:px-12 py-7 sm:py-10">

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-[1150px] mx-auto bg-[#F4D03F] px-5 sm:px-7 md:px-12 py-7 sm:py-9 flex flex-col md:flex-row justify-between md:items-center gap-6 sm:gap-7"
        >

          <div className="flex items-center gap-4 sm:gap-6">

            <div className="w-14 h-14 bg-[#4A0012] rounded-full flex items-center justify-center text-[#F4D03F] shrink-0">
              <Coffee size={25} />
            </div>

            <div>

              <p className="text-[#4A0012]/65 text-[10px] tracking-[0.25em] font-bold">
                PAUSE · REFRESH · CONNECT
              </p>

              <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#4A0012] mt-2">
                A moment to connect.
              </h3>

            </div>

          </div>

          <div className="md:text-right">

            <p className="text-[10px] tracking-widest font-bold text-[#4A0012]/65">
              TEA BREAK
            </p>

            <p className="font-serif text-2xl sm:text-3xl text-[#4A0012] mt-2">
              11:00 – 11:15 AM
            </p>

          </div>

        </motion.div>

      </section>

      {/* =================================
          06. AFTERNOON PROGRAMME
      ================================== */}

      <section className="px-4 sm:px-6 md:px-12 pt-10 sm:pt-12 pb-16 sm:pb-28">

        <div className="max-w-[1150px] mx-auto">

          <div className="flex items-center gap-2 sm:gap-4 mb-5">

            <span className="text-[#A77A20] font-bold text-xs tracking-[0.3em]">
              PART 02
            </span>

            <div className="h-px bg-[#D8CBAF] flex-1" />

            <span className="text-[#76666A] text-[10px] tracking-widest">
              CONTINUING SESSIONS
            </span>

          </div>

          {afternoonSessions.map((session, index) => (
            <SessionRow
              key={session.title}
              session={session}
              index={index + 4}
            />
          ))}

        </div>

      </section>

      {/* =================================
          07. ORGANISERS
      ================================== */}

      <section className="bg-[#4A0012] text-white px-4 sm:px-6 md:px-12 py-14 sm:py-20 md:py-24 relative overflow-hidden">

        <div className="absolute -right-32 -top-32 w-[420px] h-[420px] border border-[#F4D03F]/15 rounded-full" />

        <div className="absolute -right-12 -top-12 w-[300px] h-[300px] border border-[#F4D03F]/10 rounded-full" />

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative max-w-[1150px] mx-auto"
        >

          <div className="grid md:grid-cols-[1fr_1fr] gap-8 sm:gap-12 items-center">

            <div>

              <p className="text-[#F4D03F] text-xs tracking-[0.3em] font-bold mb-7">
                IEEE INDICON 2026
              </p>

              <h2 className="font-serif text-4xl sm:text-5xl md:text-7xl leading-tight">
                Knowledge
                <br />
                <span className="italic text-[#F4D03F]">
                  never ages.
                </span>
              </h2>

              <p className="text-white/60 leading-8 text-sm md:text-base mt-8 max-w-lg">
                Celebrating the enduring spirit of IEEE
                Life Members through knowledge sharing,
                collaboration and meaningful connections.
              </p>

            </div>

            <div className="md:border-l border-[#F4D03F]/30 md:pl-12 space-y-7 sm:space-y-9">

              <div>

                <p className="text-[#F4D03F] text-[10px] tracking-[0.25em] font-bold mb-4">
                  ORGANIZED BY
                </p>

                <h3 className="font-serif text-2xl md:text-3xl">
                  IEEE India Council
                </h3>

              </div>

              <div>

                <p className="text-[#F4D03F] text-[10px] tracking-[0.25em] font-bold mb-4">
                  IN COLLABORATION WITH
                </p>

                <h3 className="font-serif text-2xl md:text-3xl">
                  IEEE Madras Section
                </h3>

              </div>

              <div className="pt-6 border-t border-white/20">

                <div className="flex items-center gap-3 text-[#F4D03F] text-sm">
                  <MapPin size={18} />
                  Sri Sairam Engineering College, Chennai
                </div>

                <div className="flex items-center gap-3 text-white/60 text-sm mt-4">
                  <CalendarDays size={18} />
                  18 December 2026
                </div>

              </div>

            </div>

          </div>

        </motion.div>

      </section>

    </main>
  );
}
