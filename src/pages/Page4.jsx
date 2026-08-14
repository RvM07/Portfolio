import React from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

const Page4 = () => {
  gsap.registerPlugin(ScrollTrigger);

  useGSAP(function () {
    gsap.from(".txt2", {
      transform: "RotateX(-80deg)",
      opacity: 0,
      duration: 1,
      stagger: 1,
      scrollTrigger: {
        trigger: ".txt2",
        // markers: true,
        start: "top 80%",
        end: "top -170%",
        scrub: 2,
      },
    });
  });

  return (
    <div id="section4" className="bg-white text-center text-black p-5">
      <div className="txt2 leading-none text-[20vw] font-[Impact] uppercase font-bold tracking-normal">
        <h1>Helping</h1>
      </div>
      <div className="txt2 leading-none text-[20vw] font-[Impact] uppercase font-bold tracking-normal">
        <h1>My</h1>
      </div>
      <div className="txt2 leading-none text-[20vw] font-[Impact] uppercase font-bold tracking-normal">
        <h1>Clients</h1>
      </div>
      <div className="txt2 leading-none text-[20vw] font-[Impact] uppercase font-bold tracking-normal">
        <h1>To Achieve</h1>
      </div>
      <div className="txt2 leading-none text-[20vw] font-[Impact] uppercase font-bold tracking-normal">
        <h1>There</h1>
      </div>
      <div className="txt2 leading-none text-[20vw] font-[Impact] uppercase font-bold tracking-normal">
        <h1>Dreams !</h1>
      </div>
    </div>
  );
};

export default Page4;
