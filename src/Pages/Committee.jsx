import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Footer from "../components/Footer";

const sections = [
  {
    id: "steering",
    sectionName: "The Core Steering & Advisory Committee",
    members: [
      { name: "Dr. Prerna Gaur", role: "Chair, IEEE India Council (2025–2026)", image: "/committee/1.jpg" },
      { name: "Dr. Saiprakash LeoMuthu", role: "Chairman & CEO, Sairam Institutions", image: "/committee/CEO1.jpg" },
      { name: "Dr. Preeti Bajaj", role: "Chair-Elect, IEEE India Council (2025–2026)", image: "/committee/india-council/Dr. Preeti Bajaj.png" },
      { name: "Dr. Debabrata Das", role: "Past Chair, IEEE India Council", image: "/committee/4.jpg" },
      { name: "Shri. Deepak Mathur", role: "Member, IEEE Governance (2026)", image: "/committee/5.jpg" },
      { name: "Dr. S. M. Sameer", role: "R10 Director-Elect (2025–2026)", image: "/committee/6.jpg" },
      { name: "Shri. Srikanth Chandrasekaran", role: "Country Head, GIEEE, Bangalore", image: "/committee/7.jpg" },
      { name: "Manfred (Fred) Schindler", role: "Past IEEE VP, Technical Activities", image: "/committee/9.webp" },
    ],
  },
  {
    id: "general-chairs",
    sectionName: "General Chairs",
    members: [
      { name: "Dr. P. Sakthivel", role: "Professor, ECE & COE (i/c), Anna University, Chennai", image: "/committee/10.jpg" },
      { name: "Dr. J. Raja", role: "Principal, Sri Sairam Engineering College", image: "/committee/11.jpg" },
      { name: "Prof. Dr. Sudip Misra", role: "Professor, CSE, IIT Kharagpur", image: "/committee/12.jpg" },
    ],
  },
  {
    id: "conference-chair",
    sectionName: "Conference Chair",
    members: [
      { name: "Dr. Brindha Saminathan", role: "Professor, ECE, Sri Sairam Engineering College · Treasurer, IEEE Madras Section", image: "/committee/13.png" },
    ],
  },
  {
    id: "india-council",
    sectionName: "IEEE India Council",
    subtitle: "Leadership and committee members",
    members: [
      { name: "Dr. Preeti Bajaj", role: "Chair-Elect, IEEE India Council (2025–2026)", image: "/committee/india-council/Dr. Preeti Bajaj.png" },
      { name: "Dr. Nandhan", role: "Secretary, IEEE India Council", image: "/committee/india-council/Dr. Nandhan.png" },
      { name: "Dr. Rajashree Jain", role: "Treasurer, IEEE India Council", image: "/committee/india-council/Dr. Rajashree Jain.png" },
      { name: "Mr. Deepak Mathur", role: "Ombudsman", image: "/committee/5.jpg" },
      { name: "Mr. Sanjay Kar Chowdhury", role: "Vice Chair – Awards", image: "/committee/india-council/Mr. Sanjay Kar Chowdhury.png" },
      { name: "Dr. Chanakya Kumar Jha", role: "Vice Chair – Educational Activities", image: "/committee/india-council/chanakyakumar.jpg" },
      { name: "Mr. Sumit P. Makwana", role: "Vice Chair – Electronic Information, Communication and Management (ECIM)", image: "/committee/india-council/Mr. Sumit P Makwana.png" },
      { name: "Dr. Sudeendra Koushik", role: "Chair – Ethics Committee", image: "/committee/india-council/Dr. Sudeendra Koushik.png" },
      { name: "Dr. Abdul Q. Ansari", role: "Vice Chair – Humanitarian Technology Activities (HTA)", image: "/committee/india-council/Dr. Abdul Q Ansari.png" },
      { name: "Dr. Chengappa M. R.", role: "Vice Chair – Industry Relations Activities", image: "/committee/india-council/Dr. Chengappa M R.png" },
      { name: "Dr. Sudhanshu Shekhar Jamuar", role: "Coordinator, Life Member Affinity Group (LMAG)", image: "/committee/india-council/Dr Sudhanshu Shekhar Jamuar.png" },
      { name: "Dr. Tridibesh Nag", role: "Vice Chair – Membership Development", image: "/committee/india-council/Dr. Tridibesh Nag.png" },
      { name: "Dr. Lakshminarayana Sadasivuni", role: "Vice Chair – Professional Activities", image: "/committee/india-council/Dr. Lakshminarayana Sadasivuni_2.png" },
      { name: "Dr. Shashank Awasthi", role: "Vice Chair – Sister Society Coordination (IETE, IEI and others)", image: "/committee/india-council/Dr. Shashank Awasthi.png" },
      { name: "Dr. Satish K. Singh", role: "Vice Chair – Strategic Planning", image: "/committee/india-council/Dr. Satish K Singh.png" },
      { name: "Dr. Anuradha Tomar", role: "Vice Chair – Student Activities and Student Coordination Team", image: "/committee/india-council/Dr. Anuradha Tomar.png" },
      { name: "Prof. Muhammed Kasim S", role: "Chair – History Committee", image: "/committee/india-council/Prof. Muhammed Kasim S.png" },
      { name: "Dr. Prasant Misra", role: "Section Chair, Bangalore", image: "/committee/india-council/Dr. Prasant Misra.png" },
      { name: "Dr. Shashikant Patil", role: "Section Chair, Maharashtra", image: "/committee/india-council/Dr Shashikant Patiil.png" },
      { name: "Dr. Arun Kumar Singh", role: "Section Chair, Delhi", image: "/committee/india-council/arunkumar.jpg" },
      { name: "Dr. Chirag N. Paunwala", role: "Section Chair, Gujarat", image: "/committee/india-council/Dr Chirag N Paunwala.png" },
      { name: "Mr. MGPL Narayana", role: "Section Chair, Hyderabad", image: "/committee/india-council/Mr. MGPL Narayana.png" },
      { name: "Dr. Geetam Singh Tomar", role: "Section Chair, Madhya Pradesh", image: "/committee/india-council/geethamtomar.webp" },
      { name: "Dr. Yogesh Chauhan", role: "Section Chair, Uttar Pradesh", image: "/committee/india-council/Dr. Yogesh Chauhan.png" },
      { name: "Sri Chandrasekaran", role: "GIEEE India Office, GIEEE Bangalore", image: "/committee/india-council/Sri Chandrasekaran.png" },
    ],
  },
  {
    id: "madras-section",
    sectionName: "IEEE Madras Section",
    subtitle: "Section leadership and SAC members",
    members: [
      { name: "Dr. T. Shanmuganantham", role: "Vice Chairman – Academics", image: "/committee/india-council/Dr. T. Shanmuganantham.png" },
      { name: "Dr. Ramalatha Marimuthu", role: "Vice Chairman – Industry", image: "/committee/india-council/Dr. Ramalatha Marimuthu.png" },
      { name: "Dr. J. Arputha Vijayaselvi Jan", role: "Vice Chairman", image: "/committee/india-council/Dr. J. Arputha Vijayaselvi Jan.png" },
      { name: "Mr. M. Arun", role: "Vice Chairman", image: "/committee/india-council/Mr. M. Arun.png" },
      { name: "Dr. K. A. Mohamed Junaid", role: "Vice Chairman", image: "/committee/india-council/Dr. K. A. Mohamed Junaid.png" },
      { name: "Dr. M. Venkateshkumar", role: "Vice Chairman", image: "/committee/india-council/Dr. M. Venkateshkumar.png" },
      { name: "Dr. S. Arumugaperumal", role: "Vice Chairman", image: "/committee/india-council/Dr. S. Arumugaperumal.png" },
      { name: "Dr. T. Sree Sharmila", role: "Vice Chairman", image: "/committee/india-council/Dr. T. Sree Sharmila.png" },
      { name: "Mr. R. Sreekanth", role: "Vice Chairman", image: "/committee/india-council/Mr. R. Sreekanth.png" },
      { name: "Dr. K. Porkumaran", role: "Vice Chairman", image: "/committee/india-council/Dr. K. Porkumaran.png" },
      { name: "Dr. S. Kotteeswaran", role: "Chairman – SAC, IEEE Madras Section", image: "/committee/india-council/Dr. S. Kotteeswaran.png" },
      { name: "Dr. K. Vijayakumar", role: "Member – SAC, IEEE Madras Section", image: "/committee/india-council/Dr. K. Vijayakumar.png" },
      { name: "Dr. V. Thiyagarajan", role: "Member – SAC, IEEE Madras Section", image: "/committee/india-council/Dr. V. Thiyagarajan.png" },
      { name: "Er. P. Suthahar", role: "Member – SAC, IEEE Madras Section", image: "/committee/india-council/Er. P. Suthahar.png" },
    ],
  },
  {
    id: "organizing",
    sectionName: "INDICON 2026 Organizing Committee",
    subtitle: "The team coordinating the conference",
    members: [
      { name: "Dr. N. Balaji", role: "Director – Strategy, Sairam Institution", image: "/committee/india-council/Dr. N. Bhalaji.png" },
      { name: "Dr. S. Brindha", role: "Chairperson", image: "/committee/india-council/Brindha Saminathan.png" },
      { name: "Dr. Subha S", role: "Associate Professor, EIE · IEEE Student Branch Counsellor, Sri Sairam Engineering College", image: "/committee/india-council/Subha.jpg" },
      { name: "Dr. R. Prabavathi", role: "Associate Professor, Sri Sairam Engineering College", image: "/committee/india-council/Dr.R.PRABAVATHI.png" },
      { name: "Dr. V. Brindha Devi", role: "Professor, IT Department, Sri Sairam Institute of Technology", image: "/committee/india-council/brindhadevi.jpg" },
      { name: "G. Saritha", role: "Associate Professor, ECE · IEEE Student Branch Counsellor, Sri Sairam Institute of Technology", image: "/committee/india-council/saritha.png" },
      { name: "Dr. K. Mohan Raj", role: "Associate Professor, Sri Sairam Engineering College", image: "/committee/india-council/mohanraj.jpg" },
      { name: "Sivasakthi T", role: "Associate Professor, Sri Sairam Engineering College", image: "/committee/india-council/sivasakthi.jpg" },
      { name: "Dr. Somaprathiba", role: "Chair, WIE Madras Section · WIE Track Chair", image: "/committee/india-council/somaprathiba.jpg" },
      { name: "Dr. R. Praveen", role: "Assistant Professor, CSE-NITPY · Publication Chair", image: "/committee/20.jpg" },
      { name: "Dr. Sathishkumar P", role: "Assistant Professor, MECH-NITPY · Publication Chair", image: "/committee/sathish1.jpg" },
    ],
  },
];

const gridVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 110, damping: 18 },
  },
};

function SpotlightCard({ member, onSelect }) {
  return (
    <motion.article
      variants={cardVariants}
      onClick={onSelect}
      className="group relative mx-auto max-w-3xl cursor-pointer overflow-hidden rounded-tl-[3rem] rounded-br-[3rem] rounded-tr-xl rounded-bl-xl border border-[#D4AF37]/45 bg-gradient-to-br from-[#4A0012] via-[#5E061A] to-[#2B000A] p-6 text-white shadow-[0_24px_60px_rgba(74,0,18,0.24)] transition-all duration-500 hover:-translate-y-1.5 sm:p-9"
    >
      <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-[#F4D03F]/15 blur-3xl transition-transform duration-700 group-hover:scale-125" />

      <div className="relative z-10 flex flex-col items-center gap-7 text-center sm:flex-row sm:text-left">
        <div className="relative flex-shrink-0">
          <div className="absolute -inset-2 translate-x-1.5 translate-y-1.5 rounded-tl-[2rem] rounded-br-[2rem] rounded-tr-md rounded-bl-md border border-[#F4D03F]/50 transition-transform duration-500 group-hover:translate-x-2.5 group-hover:translate-y-2.5" />
          <div className="relative h-36 w-36 overflow-hidden rounded-tl-[2rem] rounded-br-[2rem] rounded-tr-md rounded-bl-md border-2 border-[#F4D03F]/80 bg-[#FAF7F0] shadow-2xl sm:h-40 sm:w-40">
            <img
              src={member.image}
              alt={member.name}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        </div>

        <div className="flex-1">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#F4D03F]/40 bg-[#F4D03F]/15 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.24em] text-[#F4D03F]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F4D03F]" />
            Conference Chair
          </span>
          <h3 className="mt-3 font-serif text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {member.name}
          </h3>
          <div className="mx-auto my-3 h-[2px] w-14 rounded-full bg-gradient-to-r from-[#F4D03F] to-transparent sm:mx-0" />
          <p className="text-xs leading-relaxed text-white/85 sm:text-sm md:text-base">
            {member.role}
          </p>
        </div>
      </div>
    </motion.article>
  );
}

function MemberCard({ member, onSelect }) {
  return (
    <motion.article
      variants={cardVariants}
      onClick={onSelect}
      className="group relative flex h-full w-full cursor-pointer flex-col items-center text-center"
    >
      {/* Dual-Layer Architectural Photo Frame (100% Bright) */}
      <div className="relative mb-5 w-full max-w-[215px]">
        {/* Offset Gold Backplate */}
        <div className="pointer-events-none absolute inset-0 translate-x-2 translate-y-2 rounded-tl-[2.4rem] rounded-br-[2.4rem] rounded-tr-lg rounded-bl-lg border border-[#D4AF37]/70 bg-[#FFF9E8] transition-all duration-500 ease-out group-hover:translate-x-3 group-hover:translate-y-3 group-hover:border-[#4A0012]/40 group-hover:bg-[#F4D03F]/20" />

        {/* Main Asymmetric Portrait */}
        <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-tl-[2.4rem] rounded-br-[2.4rem] rounded-tr-lg rounded-bl-lg border-2 border-white bg-[#FAF7F0] shadow-[0_10px_28px_rgba(74,0,18,0.1)] transition-all duration-500 ease-out group-hover:-translate-x-1 group-hover:-translate-y-1 group-hover:shadow-[0_18px_38px_rgba(74,0,18,0.18)]">
          <img
            src={member.image}
            alt={member.name}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>
      </div>

      {/* Borderless Editorial Typography */}
      <div className="flex flex-1 flex-col items-center px-2">
        <h3 className="font-serif text-lg font-bold leading-snug text-[#4A0012] transition-colors duration-300 group-hover:text-[#9A6F14]">
          {member.name}
        </h3>

        {/* Animated Expanding Hairline */}
        <div className="my-2.5 flex items-center gap-1.5">
          <span className="h-[2px] w-6 rounded-full bg-[#D4AF37] transition-all duration-500 group-hover:w-12 group-hover:bg-[#4A0012]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#F4D03F] transition-transform duration-500 group-hover:scale-125" />
          <span className="h-[2px] w-6 rounded-full bg-[#D4AF37] transition-all duration-500 group-hover:w-12 group-hover:bg-[#4A0012]" />
        </div>

        <p className="line-clamp-3 max-w-[240px] text-xs leading-relaxed text-[#66575A] sm:text-[13px]">
          {member.role}
        </p>
      </div>
    </motion.article>
  );
}

export default function Committee() {
  const [selectedMember, setSelectedMember] = useState(null);

  return (
    <>
      <main className="relative min-h-screen overflow-hidden bg-[#FAF8F2] px-4 py-24 sm:px-6 sm:py-32">
        {/* Subtle Architectural Grid Texture */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "radial-gradient(#D4AF37 0.75px, transparent 0.75px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="pointer-events-none absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-[#F4D03F]/12 blur-[140px]" />
        <div className="pointer-events-none absolute -left-40 top-[420px] h-[420px] w-[420px] rounded-full bg-[#4A0012]/6 blur-[140px]" />

        <div className="relative z-10 mx-auto max-w-[1280px]">
          {/* Editorial Header */}
          <motion.header
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="mb-14 text-center sm:mb-16"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-white/80 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.28em] text-[#9A6F14] shadow-sm backdrop-blur-sm sm:text-xs">
              IEEE INDICON 2026
            </span>
            <h1 className="mt-4 font-serif text-3xl font-bold tracking-tight text-[#4A0012] sm:text-5xl md:text-6xl">
              Organizing Committee
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-[#6E5E62] sm:mt-4 sm:text-base">
              Meet the distinguished leaders, council members, and organizing team shaping the 23rd Edition of IEEE INDICON.
            </p>
            <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-gradient-to-r from-[#C89B00] via-[#F4D03F] to-[#C89B00]" />
          </motion.header>

          {/* Committee Sections */}
          <div className="space-y-20 sm:space-y-24">
            {sections.map((section) => (
              <motion.section
                key={section.sectionName}
                variants={gridVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.04 }}
              >
                {/* Section Header */}
                <div className="mb-10 flex flex-col items-center text-center sm:mb-12">
                  <div className="mb-2 flex items-center gap-3">
                    <span className="h-[1px] w-7 bg-[#D4AF37]/70 sm:w-8" />
                    <span className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#A77A20] sm:text-[11px]">
                      {section.members.length}{" "}
                      {section.members.length === 1 ? "Member" : "Members"}
                    </span>
                    <span className="h-[1px] w-7 bg-[#D4AF37]/70 sm:w-8" />
                  </div>
                  <h2 className="font-serif text-2xl font-bold tracking-tight text-[#4A0012] sm:text-3xl md:text-4xl">
                    {section.sectionName}
                  </h2>
                  {section.subtitle && (
                    <p className="mt-2 text-xs text-[#76666A] sm:text-sm">
                      {section.subtitle}
                    </p>
                  )}
                </div>

                {/* Spotlight vs Centered 4-Per-Row Gallery */}
                {section.members.length === 1 ? (
                  <SpotlightCard
                    member={section.members[0]}
                    onSelect={() =>
                      setSelectedMember({
                        ...section.members[0],
                        sectionName: section.sectionName,
                      })
                    }
                  />
                ) : (
                  <div className="flex flex-wrap justify-center gap-x-6 gap-y-12 sm:gap-x-8 sm:gap-y-14">
                    {section.members.map((member) => (
                      <div
                        key={`${section.sectionName}-${member.name}`}
                        className="w-full max-w-[260px] sm:max-w-none sm:w-[calc(50%-1rem)] lg:w-[calc(25%-1.5rem)]"
                      >
                        <MemberCard
                          member={member}
                          onSelect={() =>
                            setSelectedMember({
                              ...member,
                              sectionName: section.sectionName,
                            })
                          }
                        />
                      </div>
                    ))}
                  </div>
                )}
              </motion.section>
            ))}
          </div>
        </div>
      </main>

      {/* Click-to-Spotlight Profile Modal */}
      <AnimatePresence>
        {selectedMember && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMember(null)}
            className="fixed inset-0 z-[999] flex items-center justify-center bg-[#260009]/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 16 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md overflow-hidden rounded-tl-[2.5rem] rounded-br-[2.5rem] rounded-tr-xl rounded-bl-xl border border-[#D4AF37]/50 bg-[#FAF8F2] p-7 text-center shadow-2xl"
            >
              <button
                onClick={() => setSelectedMember(null)}
                aria-label="Close"
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#4A0012]/10 text-[#4A0012] transition hover:bg-[#4A0012] hover:text-[#F4D03F]"
              >
                ✕
              </button>

              <div className="mx-auto mb-5 h-44 w-44 overflow-hidden rounded-tl-[2rem] rounded-br-[2rem] rounded-tr-md rounded-bl-md border-4 border-white shadow-xl ring-2 ring-[#D4AF37]/50">
                <img
                  src={selectedMember.image}
                  alt={selectedMember.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <span className="inline-block rounded-full border border-[#D4AF37]/40 bg-[#FFF9E8] px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#A77A20]">
                {selectedMember.sectionName}
              </span>

              <h3 className="mt-3 font-serif text-2xl font-bold text-[#4A0012]">
                {selectedMember.name}
              </h3>
              <div className="mx-auto my-3 h-[2px] w-12 rounded-full bg-[#F4D03F]" />
              <p className="text-sm leading-relaxed text-[#5C4A4E]">
                {selectedMember.role}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </>
  );
}