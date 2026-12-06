import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Mail, Menu, X, ArrowUpRight } from "lucide-react";

const FIBER_DETAIL_PATHS = [
  "/nettle",
  "/hemp",
  "/flax",
  "/jute",
  "/cotton",
  "/silk",
  "/cactus",
  "/banana",
  "/wool",
];

const ABOUT_SUBLINKS = [
  { label: "About Us", to: "/about", desc: "Mission, process & certifications" },
  { label: "Our Story", to: "/our-story", desc: "Our journey from Rukum since 1995" },
  { label: "Our Brand", to: "/our-brand", desc: "Dangiz sustainable lifestyle goods" },
];

function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();
  const aboutContainerRef = useRef(null);
  const closeDrawerBtnRef = useRef(null);
  const openDrawerBtnRef = useRef(null);

  const pathname = location.pathname;
  const lowerPath = pathname.toLowerCase();

  const isAboutActive =
    pathname === "/about" ||
    pathname === "/our-story" ||
    pathname === "/our-brand";
  const isFiberActive =
    pathname === "/fiber" || FIBER_DETAIL_PATHS.includes(lowerPath);
  const isJournalActive =
    pathname === "/journals" || pathname.startsWith("/blog/");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setDrawerOpen(false);
    setAboutOpen(false);
  }, [pathname]);

  // Close desktop dropdown on Escape or outside click
  useEffect(() => {
    if (!aboutOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setAboutOpen(false);
    };
    const handlePointerDown = (e) => {
      if (aboutContainerRef.current && !aboutContainerRef.current.contains(e.target)) {
        setAboutOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [aboutOpen]);

  // Mobile drawer Escape & focus management
  useEffect(() => {
    if (!drawerOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeDrawerBtnRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
        openDrawerBtnRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [drawerOpen]);

  const navLinkClass = (active) =>
    `relative px-1 py-2 text-sm font-medium tracking-wide transition-colors duration-200 ${
      active
        ? "text-[#1B6B42] font-semibold"
        : "text-[#18201B]/80 hover:text-[#1B6B42]"
    }`;

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? "bg-[#FBF9F5]/92 backdrop-blur-md border-b border-[#18201B]/10 shadow-[0_6px_24px_rgba(20,38,28,0.06)]"
            : "bg-[#FBF9F5]/80 backdrop-blur-sm border-b border-[#18201B]/6"
        }`}
      >
        <div className="editorial-container flex items-center justify-between h-18 md:h-20 gap-4">
          {/* Brand */}
          <Link
            to="/"
            className="flex items-center gap-3 shrink-0 group"
            aria-label="Himalayan Textile Industries Home"
          >
            <img
              src="/assets/img/logo/logodark.png"
              alt=""
              width={44}
              height={44}
              className="h-10 w-10 md:h-11 md:w-11 object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <div className="leading-tight">
              <span className="block font-serif-display text-base sm:text-lg md:text-xl font-semibold tracking-tight text-[#14261C]">
                Himalayan Textile
              </span>
              <span className="hidden sm:block text-[10px] uppercase tracking-[0.22em] text-[#525E56]">
                Est. 1995 · Nepal
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="desktop-primary-nav hidden lg:flex items-center gap-7">
            <Link
              to="/"
              aria-current={pathname === "/" ? "page" : undefined}
              className={navLinkClass(pathname === "/")}
            >
              Home
              {pathname === "/" && (
                <span className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#1B6B42] rounded-full" />
              )}
            </Link>

            {/* About Dropdown */}
            <div
              ref={aboutContainerRef}
              className="relative"
              onMouseEnter={() => setAboutOpen(true)}
              onMouseLeave={() => setAboutOpen(false)}
            >
              <button
                type="button"
                aria-expanded={aboutOpen}
                aria-controls="desktop-about-menu"
                onClick={() => setAboutOpen((prev) => !prev)}
                className={`${navLinkClass(isAboutActive)} inline-flex items-center gap-1 cursor-pointer`}
              >
                <span>About</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    aboutOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
                {isAboutActive && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#1B6B42] rounded-full" />
                )}
              </button>

              {aboutOpen && (
                <div
                  id="desktop-about-menu"
                  className="absolute left-0 top-full pt-2 w-72 z-50"
                >
                  <ul className="bg-[#FBF9F5] border border-[#E6DFD1] rounded-2xl shadow-[0_20px_45px_rgba(20,38,28,0.12)] p-2 space-y-1">
                    {ABOUT_SUBLINKS.map((item) => {
                      const active = pathname === item.to;
                      return (
                        <li key={item.to}>
                          <Link
                            to={item.to}
                            aria-current={active ? "page" : undefined}
                            onClick={() => setAboutOpen(false)}
                            className={`flex flex-col px-3.5 py-2.5 rounded-xl transition-colors ${
                              active
                                ? "bg-[#E8F2EC] text-[#14261C]"
                                : "hover:bg-[#F3EFE6] text-[#18201B]"
                            }`}
                          >
                            <span className="text-sm font-semibold flex items-center justify-between">
                              {item.label}
                              {active && (
                                <span className="w-1.5 h-1.5 rounded-full bg-[#1B6B42]" />
                              )}
                            </span>
                            <span className="text-xs text-[#525E56] mt-0.5">
                              {item.desc}
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>

            <Link
              to="/fiber"
              aria-current={isFiberActive ? "page" : undefined}
              className={navLinkClass(isFiberActive)}
            >
              Fibres
              {isFiberActive && (
                <span className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#1B6B42] rounded-full" />
              )}
            </Link>

            <Link
              to="/yarn"
              aria-current={pathname === "/yarn" ? "page" : undefined}
              className={navLinkClass(pathname === "/yarn")}
            >
              Yarn
              {pathname === "/yarn" && (
                <span className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#1B6B42] rounded-full" />
              )}
            </Link>

            <Link
              to="/fabric"
              aria-current={pathname === "/fabric" ? "page" : undefined}
              className={navLinkClass(pathname === "/fabric")}
            >
              Fabric
              {pathname === "/fabric" && (
                <span className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#1B6B42] rounded-full" />
              )}
            </Link>

            <Link
              to="/sustainable"
              aria-current={pathname === "/sustainable" ? "page" : undefined}
              className={navLinkClass(pathname === "/sustainable")}
            >
              Sustainability
              {pathname === "/sustainable" && (
                <span className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#1B6B42] rounded-full" />
              )}
            </Link>

            <Link
              to="/journals"
              aria-current={isJournalActive ? "page" : undefined}
              className={navLinkClass(isJournalActive)}
            >
              Journals
              {isJournalActive && (
                <span className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#1B6B42] rounded-full" />
              )}
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/contact"
              aria-current={pathname === "/contact" ? "page" : undefined}
              className={`hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
                pathname === "/contact"
                  ? "bg-[#1B6B42] text-[#FBF9F5] shadow-sm"
                  : "bg-[#14261C] text-[#FBF9F5] hover:bg-[#1B6B42]"
              }`}
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Contact</span>
            </Link>

            <button
              ref={openDrawerBtnRef}
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              aria-label="Open navigation menu"
              className="mobile-nav-trigger lg:hidden inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-[#18201B]/15 bg-[#F3EFE6]/70 text-[#18201B] hover:bg-[#E6DFD1] transition-colors cursor-pointer min-h-11"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-widest">
                Menu
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          id="mobile-nav-drawer"
        >
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-[#0D1912]/60 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />

          {/* Panel */}
          <div className="relative z-10 w-full max-w-sm bg-[#14261C] text-[#FBF9F5] h-dvh overflow-y-auto flex flex-col justify-between p-6 shadow-2xl">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-white/10">
                <Link
                  to="/"
                  onClick={() => setDrawerOpen(false)}
                  className="flex items-center gap-3"
                >
                  <img
                    src="/assets/img/logo/logowhite.png"
                    alt=""
                    width={36}
                    height={36}
                    className="h-9 w-9 object-contain"
                  />
                  <span className="font-serif-display text-lg font-semibold">
                    Himalayan Textile
                  </span>
                </Link>

                <button
                  ref={closeDrawerBtnRef}
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    openDrawerBtnRef.current?.focus();
                  }}
                  aria-label="Close navigation menu"
                  className="mobile-nav-close inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-[#FBF9F5] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile" className="mt-6">
                <ul className="space-y-2">
                  <li>
                    <Link
                      to="/"
                      aria-current={pathname === "/" ? "page" : undefined}
                      className={`flex items-center justify-between px-4 py-3 rounded-xl text-lg font-medium transition-colors ${
                        pathname === "/"
                          ? "bg-[#1B6B42] text-white"
                          : "hover:bg-white/10 text-[#FBF9F5]/90"
                      }`}
                    >
                      <span>Home</span>
                    </Link>
                  </li>

                  <li>
                    <button
                      type="button"
                      aria-expanded={mobileAboutOpen}
                      aria-controls="mobile-about-sublinks"
                      onClick={() => setMobileAboutOpen((prev) => !prev)}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-lg font-medium transition-colors cursor-pointer ${
                        isAboutActive
                          ? "bg-white/15 text-white"
                          : "hover:bg-white/10 text-[#FBF9F5]/90"
                      }`}
                    >
                      <span>About</span>
                      <ChevronDown
                        className={`w-5 h-5 transition-transform duration-200 ${
                          mobileAboutOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {mobileAboutOpen && (
                      <ul
                        id="mobile-about-sublinks"
                        className="mt-1 ml-4 pl-4 border-l border-white/15 space-y-1"
                      >
                        {ABOUT_SUBLINKS.map((item) => (
                          <li key={item.to}>
                            <Link
                              to={item.to}
                              aria-current={
                                pathname === item.to ? "page" : undefined
                              }
                              className={`block px-3 py-2.5 rounded-lg text-base transition-colors ${
                                pathname === item.to
                                  ? "bg-[#1B6B42] text-white font-medium"
                                  : "text-[#FBF9F5]/80 hover:bg-white/10"
                              }`}
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>

                  {[
                    { label: "Fibres", to: "/fiber", num: "03", active: isFiberActive },
                    { label: "Yarn", to: "/yarn", num: "04", active: pathname === "/yarn" },
                    { label: "Fabric", to: "/fabric", num: "05", active: pathname === "/fabric" },
                    {
                      label: "Sustainability",
                      to: "/sustainable",
                      num: "06",
                      active: pathname === "/sustainable",
                    },
                    {
                      label: "Journals",
                      to: "/journals",
                      num: "07",
                      active: isJournalActive,
                    },
                  ].map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        aria-current={item.active ? "page" : undefined}
                        className={`flex items-center justify-between px-4 py-3 rounded-xl text-lg font-medium transition-colors ${
                          item.active
                            ? "bg-[#1B6B42] text-white"
                            : "hover:bg-white/10 text-[#FBF9F5]/90"
                        }`}
                      >
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <div className="pt-6 border-t border-white/10 space-y-4">
              <Link
                to="/contact"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#B88A44] text-[#0D1912] font-semibold text-sm hover:bg-[#cca059] transition-colors"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <p className="text-xs text-[#FBF9F5]/60 text-center">
                Liwang 02, Rolpa 22100 · Kathmandu, Nepal
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;
