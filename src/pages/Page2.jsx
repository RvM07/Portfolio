import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import React from "react";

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
                <img
                    src="./src/assets/html-5.png"
                    className="h-12 w-12"
                />
                <img
                    src="./src/assets/css-3.png"
                    className="h-12 w-12"
                />
                <img
                    src="./src/assets/js.png"
                    className="h-12 w-12"
                />
                    <img
                        src="./src/assets/mongodb.png"
                        className="h-12 w-12"
                    />
                <img
                    src="./src/assets/atom.png"
                    className="h-12 w-12"
                />
                <img
                    src="./src/assets/nodejs.png"
                    className="h-12 w-12"
                />
                <img
                    src="./src/assets/pgadmin.png"
                    className="h-12 w-12"
                />
                <img
                    src="./src/assets/java.png"
                    className="h-12 w-12"
                />
            </div>
            <hr className="border-gray-600 rounded-full w-1/3 relative left-1/2 -translate-x-1/2 mt-5 border-2" />
        </div>
    );
};

export default Page2;
