import React, { useRef, useState } from "react";
import Page1Bottom from "../components/Page1Bottom";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Tilttext from "../components/Tilttext";
// import Tilttext from '../components/Tilttext'

const Page1 = () => {
  const tiltref = useRef(null);
  const [xVal, setxVal] = useState(0);
  const [yVal, setyVal] = useState(0);

  const mouseMoving = (e) => {
    setxVal(
      (e.clientX -
        tiltref.current.getBoundingClientRect().x -
        tiltref.current.getBoundingClientRect().width / 2) /
        20,
    );
    setyVal(
      -(
        e.clientY -
        tiltref.current.getBoundingClientRect().y -
        tiltref.current.getBoundingClientRect().height / 2
      ) / 20,
    );

    tiltref.current.style.transform = `rotateX(${yVal}deg) rotateY(${xVal}deg)`;
  };

  useGSAP(function () {
    gsap.to(tiltref.current, {
      transform: `rotateX(${yVal}deg) rotateY(${xVal}deg)`,
      duration: 3,
      ease: "power3.out",
    });
  },[xVal, yVal]);

  return (
    <div
      onMouseMove={(e) => {
        mouseMoving(e);
      }}
      className="bg-white h-screen p-8"
    >
      <div
        id="tilt"
        className="shadow-xl p-20 shadow-gray-700 bg-black h-full w-full rounded-[50px]"
      >
        <Tilttext abc={tiltref} />
        <Page1Bottom />
      </div>
    </div>
  );
};

export default Page1;
