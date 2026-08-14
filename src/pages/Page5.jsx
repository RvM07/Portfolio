import React from "react";

const Page5 = () => {
  return (
    <div className="text-center text-white p-8 h-screen">
      <div className="relative shadow-xl overflow-hidden shadow-gray-700 bg-black h-full w-full rounded-[50px]">
        <video autoplay="true" loop muted className="h-full w-full object-cover" src="src\assets\file.mp4"></video>
        <h1 className="text-[14vw] font-[Impact] uppercase absolute left-16 bottom-0 font-bold tracking-normal text text-orange-500">
          About Me
        </h1>
      </div>
    </div>
  );
};

export default Page5;
