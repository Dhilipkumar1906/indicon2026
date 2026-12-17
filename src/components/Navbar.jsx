import { useEffect, useState } from "react";
import logo from "../assets/image/logo.png";
import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle cross-page scrolling
  const scrollToSection = (id) => {
    setMenuOpen(false);
    setOpenDropdown(null);

    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 250);
    } else {
      document.getElementById(id)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  // Navigation Items (Tracks, WIE, LMAG separate; Authors grouped)
  const navItems = [
    { name: "Home", id: "home", isPage: false },
    { name: "About", id: "about", isPage: false },
    
    { name: "Tracks", id: "tracks", isPage: false },
    {
      name: "Authors",
      dropdown: [
        { name: "Call For Papers", id: "call-for-papers", isPage: true },
        { name: "Guidelines & Policies", id: "guidelines", isPage: true },
        { name: "Payment Details", id: "registration", isPage: true },
        { name: "Schedule", id: "dates", isPage: false },
      ],
    },
    { name: "IC Awards", id: "ic-awards", isPage: true },
    { name: "WIE Track", id: "wie-track", isPage: true },
    { name: "LMAG Track", id: "lmag-track", isPage: true },
    { name: "Committee", id: "committee", isPage: true },
    { name: "Venue", id: "venue", isPage: false },
  ];

  // Flat list for Mobile Menu
  const mobileItems = [
    { name: "Home", id: "home", isPage: false },
    { name: "About", id: "about", isPage: false },
    
    { name: "Tracks", id: "tracks", isPage: false },
    { name: "Call For Papers", id: "call-for-papers", isPage: true },
    { name: "Guidelines & Policies", id: "guidelines", isPage: true },
    { name: "Payment Details", id: "registration", isPage: true },
    { name: "Schedule", id: "dates", isPage: false },
    { name: "IC Awards", id: "ic-awards", isPage: true },
    { name: "WIE Track", id: "wie-track", isPage: true },
    { name: "LMAG Track", id: "lmag-track", isPage: true },
    { name: "Committee", id: "committee", isPage: true },
    { name: "Venue", id: "venue", isPage: false },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <div
        className={`
          mx-auto
          transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]
          ${scrolled ? "max-w-[1280px]" : "max-w-[1500px]"}
          px-4 md:px-8 lg:px-10
        `}
      >
        {/* Navbar */}
        <div
          className={`
            mt-3 md:mt-7
            flex items-center justify-between
            rounded-2xl
            border border-[#F4D03F]/20
            transition-all duration-500
            ${
              scrolled
                ? "bg-[rgba(109,7,26,0.75)] backdrop-blur-xl px-4 md:px-7 py-3 shadow-[0_15px_40px_rgba(0,0,0,0.25)]"
                : "bg-[#4A0012]/85 backdrop-blur-md px-4 md:px-7 py-3 md:py-4 shadow-2xl"
            }
          `}
        >
          {/* Logo */}
          <div className="flex items-center gap-2 md:gap-4 flex-shrink-0 pr-2">
            <Link to="/" onClick={() => window.scrollTo(0, 0)}>
              <img
                src={logo}
                alt="INDICON 2026"
                className={`
                  w-auto object-contain transition-all duration-700
                  ease-[cubic-bezier(0.22,1,0.36,1)]
                  ${scrolled ? "h-8 md:h-9" : "h-10 md:h-11"}
                `}
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-3.5 xl:gap-5">
            {navItems.map((item) =>
              item.dropdown ? (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.name)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    onClick={() =>
                      setOpenDropdown(
                        openDropdown === item.name ? null : item.name
                      )
                    }
                    className="
                      flex items-center gap-1
                      text-[13px] xl:text-[14px]
                      font-medium tracking-wide whitespace-nowrap
                      text-white transition-all duration-300
                      hover:text-[#F4D03F] py-2
                    "
                  >
                    {item.name}
                    <svg
                      className={`w-3.5 h-3.5 transition-transform duration-300 ${
                        openDropdown === item.name
                          ? "rotate-180 text-[#F4D03F]"
                          : ""
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.5}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>

                  {/* Dropdown Menu */}
                  {openDropdown === item.name && (
                    <div className="absolute left-0 top-full pt-2 w-56 z-50">
                      <div className="rounded-xl bg-[#4A0012]/95 backdrop-blur-xl border border-[#F4D03F]/30 shadow-2xl py-2 overflow-hidden">
                        {item.dropdown.map((sub) =>
                          sub.isPage ? (
                            <Link
                              key={sub.name}
                              to={`/${sub.id}`}
                              onClick={() => {
                                setOpenDropdown(null);
                                window.scrollTo(0, 0);
                              }}
                              className="block px-4 py-2.5 text-sm text-white/90 hover:bg-[#F4D03F]/15 hover:text-[#F4D03F] transition-colors"
                            >
                              {sub.name}
                            </Link>
                          ) : (
                            <button
                              key={sub.name}
                              onClick={() => scrollToSection(sub.id)}
                              className="block w-full text-left px-4 py-2.5 text-sm text-white/90 hover:bg-[#F4D03F]/15 hover:text-[#F4D03F] transition-colors"
                            >
                              {sub.name}
                            </button>
                          )
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ) : item.isPage ? (
                <Link
                  key={item.name}
                  to={`/${item.id}`}
                  onClick={() => window.scrollTo(0, 0)}
                  className="
                    relative text-[13px] xl:text-[14px]
                    font-medium tracking-wide whitespace-nowrap
                    text-white transition-all duration-300
                    hover:text-[#F4D03F]
                  "
                >
                  {item.name}
                </Link>
              ) : (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.id)}
                  className="
                    relative text-[13px] xl:text-[14px]
                    font-medium tracking-wide whitespace-nowrap
                    text-white transition-all duration-300
                    hover:text-[#F4D03F]
                  "
                >
                  {item.name}
                </button>
              )
            )}
          </nav>

          {/* Desktop CONTACT US Button */}
          <button
            onClick={() => scrollToSection("contact")}
            className={`
              hidden lg:flex ml-2 xl:ml-4 items-center rounded-full
              bg-[#F4D03F] text-[12.5px] xl:text-sm font-semibold
              tracking-wider text-[#4A0012] transition-all duration-500
              hover:scale-105 hover:shadow-xl flex-shrink-0
              ${scrolled ? "px-4 py-2" : "px-5 py-2.5 xl:py-3"}
            `}
          >
            CONTACT US
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-white flex items-center justify-center min-w-[40px] flex-shrink-0"
            aria-label="Toggle Menu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-7 w-7"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={
                  menuOpen
                    ? "M6 18L18 6M6 6l12 12"
                    : "M4 6h16M4 12h16M4 18h16"
                }
              />
            </svg>
          </button>
        </div>

        {/* Mobile Dropdown */}
        {menuOpen && (
          <div
            className="
              lg:hidden mt-2 rounded-2xl bg-[#4A0012]/95
              backdrop-blur-xl border border-[#F4D03F]/20
              shadow-2xl overflow-y-auto max-h-[75vh]
            "
          >
            {mobileItems.map((item) =>
              item.isPage ? (
                <Link
                  key={item.name}
                  to={`/${item.id}`}
                  onClick={() => {
                    setMenuOpen(false);
                    window.scrollTo(0, 0);
                  }}
                  className="block w-full text-left px-6 py-3.5 text-white border-b border-white/10 hover:text-[#F4D03F]"
                >
                  {item.name}
                </Link>
              ) : (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.id)}
                  className="block w-full text-left px-6 py-3.5 text-white border-b border-white/10 hover:text-[#F4D03F]"
                >
                  {item.name}
                </button>
              )
            )}

            {/* Mobile CONTACT US Button */}
            <button
              onClick={() => scrollToSection("contact")}
              className="w-full bg-[#F4D03F] text-[#4A0012] font-semibold py-4"
            >
              CONTACT US
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
