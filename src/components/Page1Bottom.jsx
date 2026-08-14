import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React from "react";
import { ImGithub } from "react-icons/im";
import { FaLinkedinIn } from "react-icons/fa";

const Page1Bottom = () => {

  useGSAP(function () {
    gsap.to("#social-icons h1", {
      rotate: 360,
      duration: 5,
      repeat: -1,
      ease: "linear",
    });
  });

  return (
    <div className="absolute left-0 bottom-0 w-full px-28 py-20 flex items-end justify-between">
      <div className="leading-none">
        <h2 className="text-[1.5vw] font-[Poppins] font-bold">
          BRAND DESIGN | WEB DESIGN
        </h2>
        <h3 className="text-[1.5vw] font-[Poppins] text-gray-500">
          BESPOKE FREELANCE
        </h3>
      </div>
      <div id="social-icons" className="text-6xl">
        <h1 className="bg-white border-2 text-black p-2 rounded-full m-2">
          <a href="https://github.com/RvM07" target="_blank" rel="noopener noreferrer">
            <ImGithub />
          </a>
        </h1>
        <h1 className="bg-blue-500 border-2 border-blue-500 text-white p-2 m-2 rounded-full">
          <a href="https://www.linkedin.com/in/reetesh-more07/" target="_blank" rel="noopener noreferrer">
            <FaLinkedinIn />
          </a>
        </h1>
      </div>
    </div>
  );
};

export default Page1Bottom;
