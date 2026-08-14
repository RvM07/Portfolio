import React from "react";
import videoFile from "../assets/file.mp4";

const Page5 = () => {
  return (
    <div className="text-center text-white p-8 h-screen">
      <div className="relative shadow-xl overflow-hidden shadow-gray-700 bg-black h-full w-full rounded-[50px]">
        <video autoPlay loop muted className="h-full w-full object-cover" src={videoFile}></video>
        <h1 className="text-[14vw] font-[Impact] uppercase absolute left-16 bottom-0 font-bold tracking-normal text text-orange-500">
          About Me
        </h1>
      </div>
    </div>
  );
};

export default Page5;
