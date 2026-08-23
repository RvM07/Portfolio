import React from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import videoFile from "../assets/file.mp4";

const Page5 = () => {
  gsap.registerPlugin(ScrollTrigger);

  useGSAP(() => {
    gsap.from(".about-heading", {
      y: 60,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".about-heading",
        start: "top 85%",
      },
    });

    gsap.from(".about-bio", {
      y: 40,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".about-bio",
        start: "top 85%",
      },
    });
  });

  return (
    <div id="section-about" className="bg-white text-black">
      {/* Hero Card — same template as Page3 */}
      <div className="text-center text-white p-4 sm:p-6 md:p-8 h-screen">
        <div className="relative shadow-xl overflow-hidden shadow-gray-700 bg-black h-full w-full rounded-[30px] sm:rounded-[50px]">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="h-full w-full object-cover opacity-40"
            src={videoFile}
          ></video>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent"></div>
          <h1 className="text-[14vw] font-[Impact] uppercase absolute left-8 sm:left-16 bottom-0 font-bold tracking-normal text-orange-500">
            About Me
          </h1>
        </div>
      </div>

      {/* About Bio — white bg, matching Page2/Page4 style */}
      <div className="bg-white text-center text-black px-6 sm:px-10 md:px-20 lg:px-32 py-16 sm:py-20 md:py-28">
        <div className="max-w-4xl mx-auto">
          <h2 className="about-heading text-3xl sm:text-4xl md:text-5xl font-[Impact] uppercase tracking-wide mb-8">
            Crafting Digital{" "}
            <span className="text-orange-500">Experiences</span>
          </h2>
          <p className="about-bio text-base sm:text-lg md:text-xl font-[Poppins] text-gray-500 leading-relaxed text-left">
            I'm Reetesh More — a passionate web developer and designer who
            transforms ideas into impactful digital experiences. With a strong
            foundation in modern web technologies like React, Node.js, and
            database systems, I build applications that are not only visually
            stunning but also performant and user-friendly. My approach
            combines clean code with creative design to deliver solutions that
            truly make a difference.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Page5;
