import React from "react";
import { ImGithub } from "react-icons/im";
import { FaLinkedinIn } from "react-icons/fa";
import { HiArrowUp } from "react-icons/hi";

const footerLinks = [
  { label: "Home", target: "section-home" },
  { label: "Skills", target: "section2" },
  { label: "Services", target: "section-services" },
  { label: "Projects", target: "section-projects" },
  { label: "Contact", target: "section-contact" },
];

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNavClick = (targetId) => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="footer text-white px-6 sm:px-10 md:px-20 lg:px-32 pt-16 sm:pt-20 pb-8">
      <div className="max-w-6xl mx-auto">
        {/* Top Section */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10 mb-14">
          {/* Brand */}
          <div>
            <h2 className="text-3xl sm:text-4xl font-[Impact] uppercase tracking-wide mb-2">
              Reetesh <span className="text-orange-500">More</span>
            </h2>
            <p className="text-gray-500 font-[Poppins] text-sm max-w-sm">
              Web Developer & Designer crafting impactful digital experiences
              with modern technologies.
            </p>
          </div>

          {/* Nav Links */}
          <nav className="flex flex-wrap gap-x-8 gap-y-3">
            {footerLinks.map((link) => (
              <a
                key={link.target}
                href={`#${link.target}`}
                className="footer-link"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.target);
                }}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Social Icons */}
          <div className="flex gap-3">
            <a
              href="https://github.com/RvM07"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social"
            >
              <ImGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/reetesh-more07/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social"
            >
              <FaLinkedinIn />
            </a>
          </div>

          {/* Copyright */}
          <p className="text-gray-600 font-[Poppins] text-xs sm:text-sm text-center">
            © {new Date().getFullYear()} Reetesh More. All rights reserved.
          </p>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            className="footer-social cursor-pointer hover:bg-orange-500/10"
            aria-label="Back to top"
          >
            <HiArrowUp />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
