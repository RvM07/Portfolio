import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import React from "react";

import htmlImg from "../assets/html-5.png";
import cssImg from "../assets/css-3.png";
import jsImg from "../assets/js.png";
import mongoImg from "../assets/mongodb.png";
import reactImg from "../assets/atom.png";
import nodeImg from "../assets/nodejs.png";
import pgImg from "../assets/pgadmin.png";
import javaImg from "../assets/java.png";

const Page2 = () => {
    gsap.registerPlugin(ScrollTrigger);

    useGSAP(function () {
        gsap.from(".txt", {
            transform: "RotateX(-80deg)",
            opacity: 0,
            duration: 1,
            ease: "power2.out",
            stagger: 1,
            scrollTrigger: {
                trigger: ".txt",
                start: "top 80%",
                end: "top -170%",
                scrub: 2,
            },
        });
    });

    return (
        <div id="section2" className="bg-white text-center text-black p-5">
            <h3 className="text-gray-500 text-2xl font-[Poppins]">
                Reetesh More | Designer & Developer
            </h3>
            <div className="txt leading-none text-[22vw] font-[Impact] uppercase font-bold tracking-normal">
                <h1>Impactful</h1>
            </div>
            <div className="txt leading-none text-[22vw] font-[Impact] uppercase font-bold tracking-normal">
                <h1>Design</h1>
            </div>
            <div className="txt leading-none text-[22vw] font-[Impact] uppercase font-bold tracking-normal">
                <h1>Is the</h1>
            </div>
            <div className="txt leading-none text-[22vw] font-[Impact] uppercase font-bold tracking-normal">
                <h1>Design</h1>
            </div>
            <div className="txt leading-none text-[22vw] font-[Impact] uppercase font-bold tracking-normal">
                <h1>that</h1>
            </div>
            <div className="txt leading-none text-[22vw] font-[Impact] uppercase font-bold tracking-normal">
                <h1>Works</h1>
            </div>
            <div className="mt-10 flex justify-center gap-10">
                <img src={htmlImg} className="h-12 w-12" />
                <img src={cssImg} className="h-12 w-12" />
                <img src={jsImg} className="h-12 w-12" />
                <img src={mongoImg} className="h-12 w-12" />
                <img src={reactImg} className="h-12 w-12" />
                <img src={nodeImg} className="h-12 w-12" />
                <img src={pgImg} className="h-12 w-12" />
                <img src={javaImg} className="h-12 w-12" />
            </div>
            <hr className="border-gray-600 rounded-full w-1/3 relative left-1/2 -translate-x-1/2 mt-5 border-2" />
        </div>
    );
};

export default Page2;
