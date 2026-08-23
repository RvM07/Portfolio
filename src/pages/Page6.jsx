import React from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { ImGithub } from "react-icons/im";
import { FaLinkedinIn } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import { HiOutlineLocationMarker } from "react-icons/hi";

const Page6 = () => {
  gsap.registerPlugin(ScrollTrigger);

  useGSAP(() => {
    gsap.from(".contact-form-anim", {
      y: 50,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".contact-form-anim",
        start: "top 80%",
      },
    });

    gsap.from(".contact-info-anim", {
      y: 50,
      opacity: 0,
      duration: 0.8,
      delay: 0.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".contact-info-anim",
        start: "top 80%",
      },
    });
  });

  return (
    <div id="section-contact" className="bg-white text-black">
      {/* Hero Card — same template as Page3 */}
      <div className="text-center text-white p-4 sm:p-6 md:p-8 h-screen">
        <div className="relative shadow-xl overflow-hidden shadow-gray-700 bg-black h-full w-full rounded-[30px] sm:rounded-[50px]">
          <h1 className="text-[14vw] font-[Impact] uppercase absolute left-8 sm:left-16 bottom-0 font-bold tracking-normal text-orange-500">
            Contact
          </h1>
        </div>
      </div>

      {/* Contact Content — white bg */}
      <div className="bg-white text-black px-6 sm:px-10 md:px-20 lg:px-32 py-16 sm:py-20 md:py-28">
        <div className="max-w-6xl mx-auto">
          {/* Heading */}
          <div className="text-center mb-12 sm:mb-16 md:mb-20">
            <h2 className="text-5xl sm:text-6xl md:text-7xl font-[Impact] uppercase tracking-wide">
              Let's Work
            </h2>
            <h2 className="text-5xl sm:text-6xl md:text-7xl font-[Impact] uppercase tracking-wide text-orange-500">
              Together
            </h2>
            <p className="mt-6 text-gray-500 font-[Poppins] text-base sm:text-lg max-w-2xl mx-auto">
              Have a project in mind or want to collaborate? Drop me a message
              and I'll get back to you as soon as possible.
            </p>
          </div>

          {/* Contact Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16">
            {/* Form */}
            <div className="contact-form-anim lg:col-span-3">
              <form
                className="contact-form-light p-6 sm:p-8 md:p-10"
                onSubmit={(e) => e.preventDefault()}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                  <div>
                    <label
                      className="block text-sm font-[Poppins] text-gray-500 mb-2"
                      htmlFor="contact-name"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      className="contact-input-light"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label
                      className="block text-sm font-[Poppins] text-gray-500 mb-2"
                      htmlFor="contact-email"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      className="contact-input-light"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div className="mb-5">
                  <label
                    className="block text-sm font-[Poppins] text-gray-500 mb-2"
                    htmlFor="contact-subject"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    className="contact-input-light"
                    placeholder="Project Inquiry"
                  />
                </div>
                <div className="mb-6">
                  <label
                    className="block text-sm font-[Poppins] text-gray-500 mb-2"
                    htmlFor="contact-message"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    className="contact-input-light"
                    placeholder="Tell me about your project..."
                    rows="5"
                  ></textarea>
                </div>
                <button type="submit" className="submit-btn">
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="contact-info-anim lg:col-span-2 flex flex-col gap-5">
              <div className="contact-card-light">
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-10 h-10 rounded-full bg-orange-500/10 flex items-center justify-center text-orange-500 text-lg">
                    <HiOutlineMail />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 font-[Poppins]">Email</p>
                    <a
                      href="mailto:reeteshmore07@gmail.com"
                      className="text-black font-[Poppins] font-medium hover:text-orange-500 transition-colors text-sm sm:text-base"
                    >
                      reeteshmore24@gmail.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="contact-card-light">
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-10 h-10 rounded-full bg-orange-500/10 flex items-center justify-center text-orange-500 text-lg">
                    <HiOutlineLocationMarker />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 font-[Poppins]">
                      Location
                    </p>
                    <p className="text-black font-[Poppins] font-medium text-sm sm:text-base">
                      India
                    </p>
                  </div>
                </div>
              </div>

              <div className="contact-card-light">
                <p className="text-sm text-gray-400 font-[Poppins] mb-4">
                  Find me online
                </p>
                <div className="flex gap-3">
                  <a
                    href="https://github.com/RvM07"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-icon-light"
                  >
                    <ImGithub />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/reetesh-more07/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-icon-light"
                  >
                    <FaLinkedinIn />
                  </a>
                </div>
              </div>

              {/* Availability Badge */}
              <div className="contact-card-light border-green-500/30">
                <div className="flex items-center gap-3">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                  </span>
                  <p className="text-sm font-[Poppins] text-green-600 font-medium">
                    Available for freelance work
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page6;
