import React, { useState, useRef, useEffect } from "react";
import { CgMenuGridO } from "react-icons/cg";
import { IoClose } from "react-icons/io5";
import gsap from "gsap";

const navLinks = [
  { label: "Home", target: "section-home" },
  { label: "Skills", target: "section2" },
  { label: "Services", target: "section-services" },
  { label: "About", target: "section4" },
  { label: "Projects", target: "section-projects" },
  { label: "Contact", target: "section-contact" },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const overlayRef = useRef(null);
  const linksRef = useRef([]);

  useEffect(() => {
    if (menuOpen) {
      // Prevent body scroll when menu is open
      document.body.style.overflow = "hidden";

      // Animate links staggered entrance
      gsap.fromTo(
        linksRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: "power3.out",
          delay: 0.15,
        }
      );
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleNavClick = (targetId) => {
    setMenuOpen(false);
    setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }, 300);
  };

  return (
    <>
      {/* Fixed Header Bar */}
      <div className="fixed w-full z-50 p-4 sm:p-6 md:p-10 lg:p-15 flex items-center justify-end gap-2 sm:gap-3">
        <a href="#section-contact" onClick={(e) => { e.preventDefault(); handleNavClick("section-contact"); }}>
          <button className="bg-black shadow-lg shadow-black/50 border-2 sm:border-4 border-white/20 rounded-full px-3 py-1 sm:px-4 sm:py-1.5 md:px-6 md:py-2 font-[Poppins] font-bold text-xs sm:text-sm md:text-base text-white hover:bg-orange-500 hover:border-orange-500 hover:shadow-orange-500/30 transition-all duration-300 cursor-pointer">
            Hire Me
          </button>
        </a>
        <button
          onClick={() => setMenuOpen(true)}
          className="text-2xl sm:text-3xl md:text-4xl text-gray-400 hover:text-orange-500 transition-colors duration-300 cursor-pointer"
          aria-label="Open menu"
        >
          <CgMenuGridO />
        </button>
      </div>

      {/* Fullscreen Menu Overlay */}
      <div
        ref={overlayRef}
        className={`menu-overlay ${menuOpen ? "active" : ""}`}
      >
        <button
          className="menu-close"
          onClick={() => setMenuOpen(false)}
          aria-label="Close menu"
        >
          <IoClose />
        </button>

        <nav>
          {navLinks.map((link, i) => (
            <a
              key={link.target}
              ref={(el) => (linksRef.current[i] = el)}
              href={`#${link.target}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.target);
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Bottom decoration in menu */}
        <div className="absolute bottom-8 left-0 right-0 text-center">
          <p className="text-gray-500 font-[Poppins] text-sm tracking-widest uppercase">
            Reetesh More © {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </>
  );
};

export default Header;