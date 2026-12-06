
import { useEffect } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Clock3,
  CalendarDays,
  MessageCircle,
  Lightbulb,
  Trophy,
  ArrowDown,
  Sparkles,
  MapPin,
} from "lucide-react";

const registrationLink =
  "https://forms.gle/H2wiHLWekr7hJAJg6";

const sessions = [
  {
    no: "01",
    tag: "CHALLENGE",
    title: "THE WORLD NEEDS AN UPDATE.",
    subtitle: "A Reverse Fishbowl Experience",
    duration: "30 MINUTES",
    description:
      "An unconventional discussion where participants lead the conversation while experts listen, reflect and respond. Challenge established practices and explore how the engineering ecosystem can be redesigned for future generations.",
    note:
      "Six participant speakers will be shortlisted through an expression-of-interest process during registration.",
    icon: MessageCircle,
  },
  {
    no: "02",
    tag: "EXPERIENCE",
    title: "THE FINAL 45",
    subtitle: "Engineering, Strategy & Leadership Simulation",
    duration: "45 MINUTES",
    description:
      "Participants will be presented with a real world inspired challenge and assigned differnet stakeholders roles. Working in roles. Working in teams, they will negotiate competing priorities, respond to unexpected developments and arrive at a collective decision, followed by expert feedback.",
    note:
      "The challenge will be revealed during the session.",
    icon: Lightbulb,
  },
  {
    no: "03",
    tag: "RESEARCH SHOWCASE",
    title: "M V CHAUHAN ALL INDIA STUDENT PAPER CONTEST 2026",
    subtitle:
      "Technology for Women: Engineering Solutions for Real-World Challenges",
    duration: "30 MINUTES",
    description:
      "The three shortlisted teams from the Special WIE Track of the contest will present their research and engineering solutions addressing real-world challenges faced by women.",
    note:
      "Discover student-led innovations and their potential societal impact.",
    icon: Trophy,
  },
];


const shortlistedPapers = [
  {
    no: "01",
    title:
      "Low-Latency Women Safety Monitoring with On-Device AI, Geo-Fencing and a Blockchain-Based Digital ID",
    authors: "Monisha D, Rakesh G and Ratnakirti Roy",
    institution: "Acharya Institute of Technology, Bangalore",
  },
  {
    no: "02",
    title:
      "VoiceVerse: An AI-Powered Multilingual Content Localization Engine for Vocational Training",
    authors: "Harish D, Lakshman NS and Rogith S",
    institution: "Sri Sairam Engineering College, Chennai",
  },
  {
    no: "03",
    title:
      "An FPGA-Accelerated Transformer-Based Framework for Real-Time Epileptic Seizure Detection Using EEG Signals",
    authors:
      "Spandana Behera, Srusti Sikha Tripathy and Jyotirmayee Patnaik",
    institution:
      "Parala Maharaja Engineering College, Berhampur, Odisha",
  },
];


const schedule = [
  ["10:00 AM", "Welcome and introductory remarks", "5 min"],
  ["10:05 AM", "THE WORLD NEEDS AN UPDATE.", "30 min"],
  ["10:35 AM", "Transition and team formation", "5 min"],
  ["10:40 AM", "THE FINAL 45", "45 min"],
  [
    "11:25 AM",
    "M V Chauhan Student Paper Contest – Presentations",
    "30 min",
  ],
  ["11:55 AM", "Felicitation and closing remarks", "5 min"],
];

const reveal = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0 },
};

export default function WIETrack() {
  useEffect(() => {
    // Always open the page from the top
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, []);

  return (
    <main className="bg-[#F8F5ED] text-[#4A0012] overflow-hidden">

     
{/* =================================
    WIE TRACK – INTEGRATED HERO
================================== */}

<section className="pt-24 sm:pt-28 md:pt-32 pb-12 md:pb-16 px-4 sm:px-5 md:px-10">

  <div className="max-w-[1250px] mx-auto">

    {/* Breadcrumb */}
    <div className="flex flex-wrap items-center gap-2 text-[10px] sm:text-[11px] text-[#8B7778] mb-5 sm:mb-8">
      <span>IEEE INDICON 2026</span>
      <span>/</span>
      <span>Special Tracks</span>
      <span>/</span>
      <span className="text-[#A77A20] font-semibold">
        Women in Engineering
      </span>
    </div>

    {/* Hero Card */}
    <div className="relative overflow-hidden rounded-2xl bg-[#4A0012] text-white">

      {/* Decorative circles */}
      <div className="absolute -right-24 -top-32 w-[400px] h-[400px] rounded-full border border-[#F4D03F]/15" />
      <div className="absolute -right-12 -top-20 w-[300px] h-[300px] rounded-full border border-[#F4D03F]/15" />

      <div className="relative z-10 grid lg:grid-cols-[1.2fr_.8fr] items-center gap-8 lg:gap-10 px-5 sm:px-7 py-8 sm:py-10 md:px-14 md:py-14">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >

          <div className="inline-flex items-center gap-2 border border-[#F4D03F]/40 rounded-full px-4 py-2 mb-7">

            <span className="w-2 h-2 bg-[#F4D03F] rounded-full" />

            <span className="text-[#F4D03F] text-[9px] md:text-[10px] tracking-[0.22em] font-bold">
              SPECIAL TRACK · IEEE INDICON 2026
            </span>

          </div>

          <p className="text-[#F4D03F] text-[10px] sm:text-xs tracking-[0.2em] sm:tracking-[0.3em] font-bold mb-4">
            WOMEN IN ENGINEERING
          </p>

          <h1 className="font-serif text-4xl xs:text-5xl sm:text-6xl md:text-7xl leading-[1.05]">
            Women who
            <br />
            <span className="italic text-[#F4D03F]">
              engineer
            </span>
            <br />
            the future.
          </h1>

          <p className="text-white/75 text-sm sm:text-base leading-7 max-w-xl mt-5 sm:mt-6 break-words" >
            Think beyond technology. Challenge conventions.
            Engineer possibilities.

            The IEEE INDICON 2026 Women in Engineering Track brings together students,
researchers, academicians and industry professionals for an interactive experience
combining technology, leadership, sustainability and strategic decision-making. 
Through three distinctive sessions, participants will gain technical insights, engage with
experts, challenge conventional thinking and develop practical leadership and problemsolving
skills.
          </p>

          {/* BUTTONS */}
          <div className="flex flex-col xs:flex-row flex-wrap items-stretch xs:items-center gap-3 mt-7 sm:mt-8">

            <a
              href="https://forms.gle/H2wiHLWekr7hJAJg6"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex justify-center items-center gap-3 bg-[#F4D03F] text-[#4A0012] px-5 sm:px-6 py-3.5 rounded-full text-xs font-bold hover:bg-white transition-all duration-300"
            >
              Register Now
              <ArrowUpRight size={16} />
            </a>

            <a
              href="#wie-sessions"
              className="inline-flex justify-center items-center gap-3 border border-white/40 text-white px-5 sm:px-6 py-3.5 rounded-full text-xs font-semibold hover:bg-white hover:text-[#4A0012] transition-all duration-300"
            >
              Explore Sessions
              <ArrowDown size={16} />
            </a>

          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-5 mt-7 sm:mt-8">

            <span className="text-[#F4D03F] text-[9px] tracking-[0.2em] font-bold">
              19 DECEMBER 2026
            </span>

            <span className="w-1 h-1 rounded-full bg-[#F4D03F]" />

            <span className="text-white/60 text-[9px] tracking-[0.2em]">
              10 AM – 12 PM
            </span>

          </div>

        </motion.div>

        {/* RIGHT IDENTITY PANEL */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative flex justify-center lg:justify-end"
        >

          <div className="w-full max-w-[340px] bg-white/[0.07] border border-white/15 rounded-xl p-5 sm:p-7 md:p-9 backdrop-blur-sm">

            <div className="flex justify-between items-center mb-8">

              <span className="text-[#F4D03F] text-[10px] tracking-[0.25em] font-bold">
                WIE 2026
              </span>

              <Sparkles size={20} className="text-[#F4D03F]" />

            </div>

            <div className="font-serif text-[88px] sm:text-[105px] md:text-[125px] leading-none text-[#F4D03F]">
              W
            </div>

            <div className="w-full h-px bg-white/20 my-7" />

            <p className="text-white text-lg font-semibold">
              Women in Engineering
            </p>

            <p className="text-white/55 text-xs leading-6 mt-3">
              Ideas. Innovation. Influence.
              A platform to shape tomorrow.
            </p>

            <div className="grid grid-cols-2 gap-4 mt-8">

              <div>
                <p className="text-[#F4D03F] text-2xl font-serif">
                  19
                </p>
                <p className="text-white/50 text-[9px] tracking-widest mt-1">
                  DECEMBER
                </p>
              </div>

              <div>
                <p className="text-[#F4D03F] text-2xl font-serif">
                  02
                </p>
                <p className="text-white/50 text-[9px] tracking-widest mt-1">
                  HOURS
                </p>
              </div>

            </div>

          </div>

        </motion.div>

      </div>

    </div>

    {/* INFORMATION STRIP */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 border-b border-[#D8CBAF] py-5 sm:py-6 mt-4 sm:mt-5">

      <div className="flex items-center gap-3">

        <CalendarDays size={19} className="text-[#A77A20]" />

        <div>
          <p className="text-[9px] text-[#A77A20] tracking-widest font-bold">
            EVENT DATE
          </p>
          <p className="text-xs text-[#4A0012] font-semibold mt-1">
            19 December 2026
          </p>
        </div>

      </div>

      <div className="flex items-center gap-3">

        <Clock3 size={19} className="text-[#A77A20]" />

        <div>
          <p className="text-[9px] text-[#A77A20] tracking-widest font-bold">
            DURATION
          </p>
          <p className="text-xs text-[#4A0012] font-semibold mt-1">
            10 AM – 12 PM
          </p>
        </div>

      </div>

      <div className="flex items-center gap-3">

        <MapPin size={19} className="text-[#A77A20]" />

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

      {/* =========================================
          INTRODUCTION
      ========================================== */}
      <section className="bg-[#4A0012] text-white py-14 md:py-20 px-4 sm:px-6">

        <div className="max-w-[1100px] mx-auto grid md:grid-cols-[.7fr_1.3fr] gap-7 sm:gap-8 items-center">

          <div>
            <p className="text-[#F4D03F] text-xs tracking-[0.3em] font-bold">
              THE WIE EXPERIENCE
            </p>

            <h2 className="font-serif text-4xl md:text-5xl mt-5 leading-tight">
              Ideas.
              <br />
              Innovation.
              <br />

              <span className="italic text-[#F4D03F]">
                Influence.
              </span>
            </h2>
          </div>

          <p className="text-white/70 leading-8 text-base md:text-lg">
            Through three distinctive sessions, participants will gain
            technical insights, engage with experts, challenge conventional
            thinking and develop practical leadership and problem-solving
            skills.
          </p>

        </div>
      </section>

      {/* =========================================
          SESSIONS
      ========================================== */}
      <section
        id="wie-sessions"
        className="py-16 sm:py-20 md:py-32 px-4 sm:px-6 scroll-mt-24"
      >

        <div className="max-w-[1150px] mx-auto">

          <div className="mb-10 sm:mb-16">

            <p className="text-xs font-bold tracking-[0.3em] text-[#A77A20]">
              WHAT AWAITS YOU
            </p>

            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl mt-5 leading-tight">
              Three ways to
              <br />

              <span className="italic text-[#A77A20]">
                make an impact.
              </span>
            </h2>

          </div>

          <div className="border-t border-[#D9C99F]">

            {sessions.map((session, index) => (
              
                <motion.article
                  key={session.no}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={reveal}
                  transition={{ duration: 0.6 }}
                  className="grid grid-cols-1 sm:grid-cols-[64px_1fr] md:grid-cols-[100px_1fr] gap-4 sm:gap-6 md:gap-10 py-9 sm:py-12 md:py-16 border-b border-[#D9C99F] group"
                >

                  <div>
                    <span className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#B58B32]">
                      {session.no}
                    </span>
                  </div>

                  <div>

                    <div className="flex flex-col sm:flex-row sm:flex-wrap sm:justify-between gap-3 sm:gap-4 sm:items-center">

                      <p className="text-xs tracking-[0.25em] font-bold text-[#A77A20]">
                        {session.tag}
                      </p>

                      <span className="self-start text-[11px] sm:text-xs border border-[#D9C99F] rounded-full px-3 sm:px-4 py-2">
                        {session.duration}
                      </span>

                    </div>

                    <div className="grid lg:grid-cols-[1fr_1fr] gap-5 sm:gap-8 mt-5 min-w-0">

                      <div>

                        <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl leading-tight break-words group-hover:text-[#A77A20] transition-colors">
                          {session.title}
                        </h3>

                        <p className="text-[#A77A20] italic mt-4">
                          {session.subtitle}
                        </p>

                      </div>

                      <div>

                        <p className="text-sm text-[#76666A] leading-8">
                          {session.description}
                        </p>

                        <p className="text-sm font-medium text-[#4A0012] leading-7 mt-4">
                          {session.note}
                        </p>

                      </div>

                    </div>
                  </div>

                </motion.article>
            ))}

          </div>
        </div>
      </section>

{/* =========================================
    SHORTLISTED PAPERS ANNOUNCEMENT
========================================== */}

<section
  id="wie-shortlisted"
  className="relative py-16 sm:py-20 md:py-32 px-4 sm:px-6 overflow-hidden bg-[#4A0012]"
>
  {/* Background decoration */}
  <div className="absolute -top-40 -right-40 w-[450px] h-[450px] rounded-full border border-[#F4D03F]/10" />
  <div className="absolute -bottom-40 -left-40 w-[450px] h-[450px] rounded-full border border-[#F4D03F]/10" />

  <div className="max-w-[1150px] mx-auto relative">

    {/* Header */}
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={reveal}
      transition={{ duration: 0.7 }}
      className="grid lg:grid-cols-[1fr_.7fr] gap-8 sm:gap-10 items-end mb-10 sm:mb-16"
    >
      <div>
        <div className="inline-flex items-center gap-3 border border-[#F4D03F]/40 rounded-full px-5 py-2 mb-8">
          <span className="w-2 h-2 rounded-full bg-[#F4D03F]" />
          <span className="text-[#F4D03F] text-[10px] md:text-xs tracking-[0.25em] font-bold">
            OFFICIAL ANNOUNCEMENT
          </span>
        </div>

        <p className="text-[#F4D03F] text-xs tracking-[0.3em] font-bold mb-5">
          M. V. CHOUHAN · WIE TRACK
        </p>

        <h2 className="font-serif text-4xl sm:text-5xl md:text-7xl text-white leading-[1.05]">
          Selected to
          <br />
          take the{" "}
          <span className="italic text-[#F4D03F]">
            stage.
          </span>
        </h2>

        <p className="text-white/65 text-sm md:text-base leading-8 max-w-xl mt-7">
          IEEE INDICON 2026 is pleased to announce the shortlisted papers selected under the M. V. Chouhan All India Student Paper Contest 2026. Following the successful completion of the evaluation process, three papers have been shortlisted for presentation on 19 December 2026 at Sri Sairam Engineering College, Chennai.
        </p>
      </div>

      {/* Shortlisted count */}
      <div className="lg:text-right border-t lg:border-t-0 lg:border-l border-[#F4D03F]/30 pt-7 lg:pt-0 lg:pl-10">
        <p className="font-serif text-[76px] sm:text-[100px] md:text-[130px] text-[#F4D03F] leading-none">
          03
        </p>

        <p className="text-white text-xs tracking-[0.3em] font-semibold mt-3">
          SHORTLISTED PAPERS
        </p>

        <p className="text-white/50 text-xs mt-3">
          Selected for presentation
        </p>
      </div>
    </motion.div>

    {/* Paper cards */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">

      {shortlistedPapers.map((paper, index) => (
        <motion.article
          key={paper.no}
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: 0.65,
            delay: index * 0.12,
          }}
          className="group relative bg-[#F8F5ED] rounded-2xl p-5 sm:p-6 md:p-7 flex flex-col min-h-0 lg:min-h-[350px] hover:-translate-y-1 lg:hover:-translate-y-2 transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.25)]"
        >

          {/* Card top */}
          <div className="flex justify-between items-center mb-8">

            <span className="font-serif text-5xl text-[#B58B32]">
              {paper.no}
            </span>

            <span className="text-[9px] tracking-[0.18em] font-bold text-[#4A0012] border border-[#D8C99F] rounded-full px-3 py-2">
              SHORTLISTED
            </span>

          </div>

          {/* Gold separator */}
          <div className="w-12 h-[2px] bg-[#B58B32] mb-6 group-hover:w-20 transition-all duration-500" />

          {/* Title */}
          <h3 className="font-serif text-xl md:text-2xl text-[#4A0012] leading-snug">
            {paper.title}
          </h3>

          {/* Author details */}
          <div className="mt-auto pt-8">

            <p className="text-[10px] tracking-[0.2em] font-bold text-[#A77A20] mb-3">
              AUTHORS
            </p>

            <p className="text-sm text-[#4A0012] font-medium leading-6">
              {paper.authors}
            </p>

            <div className="border-t border-[#E4D9C3] mt-5 pt-5">

              <p className="text-[10px] tracking-[0.2em] font-bold text-[#A77A20] mb-2">
                INSTITUTION
              </p>

              <p className="text-xs text-[#76666A] leading-6">
                {paper.institution}
              </p>

            </div>

          </div>

        </motion.article>
      ))}

    </div>

    {/* Announcement footer */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="mt-8 sm:mt-10 border border-[#F4D03F]/30 rounded-2xl p-5 sm:p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5 sm:gap-6"
    >

      <div>
        <p className="text-[#F4D03F] text-xs tracking-[0.25em] font-bold">
          THE PRESENTATION
        </p>

        <h3 className="font-serif text-2xl md:text-3xl text-white mt-3">
          See you at IEEE INDICON 2026.
        </h3>

        <p className="text-white/55 text-sm mt-3">
          Sri Sairam Engineering College, Chennai
        </p>
      </div>

      <div className="flex flex-col md:items-end gap-2 shrink-0">
        <span className="text-[#F4D03F] text-2xl font-serif">
          19 DEC 2026
        </span>

        <span className="text-white/55 text-xs tracking-widest">
          WIE TRACK PRESENTATIONS
        </span>
      </div>

    </motion.div>

    {/* Closing note */}
    <p className="text-center text-white/40 text-[10px] md:text-xs tracking-[0.18em] mt-10">
      CONGRATULATIONS TO ALL SHORTLISTED AUTHORS
    </p>

  </div>
</section>


      {/* =========================================
          SCHEDULE
      ========================================== */}
      <section className="bg-[#EEE6D5] py-16 sm:py-20 md:py-28 px-4 sm:px-6">

        <div className="max-w-[1100px] mx-auto grid lg:grid-cols-[.75fr_1.25fr] gap-8 sm:gap-12">

          <div>

            <p className="text-xs tracking-[0.3em] text-[#A77A20] font-bold">
              SAVE THE TIMING
            </p>

            <h2 className="font-serif text-5xl md:text-6xl mt-5 leading-tight">
              A morning
              <br />

              of{" "}
              <span className="italic text-[#A77A20]">
                possibilities.
              </span>
            </h2>

            <div className="mt-9 space-y-4">

              <p className="flex items-center gap-3 text-sm">
                <CalendarDays size={18} className="text-[#A77A20]" />
                19 December 2026
              </p>

              <p className="flex items-center gap-3 text-sm">
                <Clock3 size={18} className="text-[#A77A20]" />
                10:00 AM – 12:00 PM
              </p>

            </div>
          </div>

          <div className="bg-[#FFFDF8] rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-9 min-w-0">

            {schedule.map((item, index) => (

              <div
                key={item[0]}
                className={`grid grid-cols-[72px_minmax(0,1fr)] sm:grid-cols-[85px_minmax(0,1fr)_auto] gap-x-2 sm:gap-3 gap-y-1 py-4 sm:py-5 ${
                  index !== schedule.length - 1
                    ? "border-b border-[#E8DDC6]"
                    : ""
                }`}
              >

                <span className="text-xs md:text-sm font-bold text-[#A77A20]">
                  {item[0]}
                </span>

                <span className="text-sm text-[#4A0012] font-medium leading-6">
                  {item[1]}
                </span>

                <span className="col-start-2 sm:col-start-auto text-[11px] sm:text-xs text-[#8B777B] whitespace-nowrap">
                  {item[2]}
                </span>

              </div>

            ))}

            <div className="mt-7 flex justify-between items-center bg-[#4A0012] text-white rounded-xl p-5">

              <span className="text-sm font-semibold">
                TOTAL DURATION
              </span>

              <span className="text-[#F4D03F] font-bold text-xl">
                120 MIN
              </span>

            </div>

          </div>
        </div>
      </section>

      {/* =========================================
          REGISTRATION CTA
      ========================================== */}
      <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6">

        <div className="max-w-[1150px] mx-auto relative bg-[#4A0012] text-white rounded-2xl sm:rounded-[30px] overflow-hidden p-6 sm:p-9 md:p-16">

          {/* Decorative circles */}
          <div className="absolute -right-20 -top-32 w-96 h-96 border border-[#F4D03F]/20 rounded-full" />

          <div className="absolute -right-5 -top-16 w-72 h-72 border border-[#F4D03F]/20 rounded-full" />

          <div className="relative max-w-2xl">

            <p className="text-[#F4D03F] tracking-[0.3em] text-xs font-bold">
              YOUR NEXT STEP STARTS HERE
            </p>

            <h2 className="font-serif text-4xl sm:text-5xl md:text-7xl mt-6 leading-tight">
              Be part of
              <br />

              something{" "}
              <span className="italic text-[#F4D03F]">
                bigger.
              </span>
            </h2>

            <p className="text-white/65 leading-8 mt-6">
              Join the IEEE INDICON 2026 Women in Engineering Track.
              Bring your perspective, ideas and ambition.
            </p>

            <a
              href={registrationLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 mt-9 px-8 py-4 bg-[#F4D03F] text-[#4A0012] font-bold rounded-full hover:bg-white transition-all duration-300"
            >
              Register Now
              <ArrowUpRight size={19} />
            </a>

          </div>
        </div>
      </section>
      

      {/* =========================================
          CONTACT
      ========================================== */}
      <footer className="bg-[#F0E9DA] px-4 sm:px-6 py-14 sm:py-16">

        <div className="max-w-[1100px] mx-auto">

          <p className="text-xs tracking-[0.3em] text-[#A77A20] font-bold">
            GET IN TOUCH
          </p>

          <h2 className="font-serif text-4xl mt-4">
            For Queries & Contact
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-9 max-w-2xl">

            <div className="border-l-2 border-[#A77A20] pl-5 py-2">

              <p className="font-bold">
                Dr. Soma Prathibha
              </p>

              <a
                href="tel:+919444679807"
                className="text-sm text-[#806F70] mt-2 block hover:text-[#A77A20]"
              >
                +91 94446 79807
              </a>

            </div>

            <div className="border-l-2 border-[#A77A20] pl-5 py-2">

              <p className="font-bold">
                Indhumathi Gunasekaran
              </p>

              <a
                href="tel:+919442964170"
                className="text-sm text-[#806F70] mt-2 block hover:text-[#A77A20]"
              >
                +91 94429 64170
              </a>

            </div>

          </div>

          <div className="border-t border-[#D9C99F] mt-10 sm:mt-14 pt-6 flex flex-col sm:flex-row sm:flex-wrap sm:justify-between gap-3 sm:gap-4 text-[11px] sm:text-xs text-[#806F70]">

            <span>
              IEEE INDICON 2026 · WOMEN IN ENGINEERING
            </span>

            <span>
              Ideas. Innovation. Influence.
            </span>

          </div>

        </div>
      </footer>

    </main>
  );
}
