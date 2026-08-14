import React from "react";

const Tilttext = (props) => {
  return (
    <div id="tiltdiv" ref={props.abc} className="mt-40 leading-none">
      <h1 className="text-[3vw] font-[Impact]">
        I am a{" "}
        <span className="text-orange-500 font-[Impact]">Web Developer</span>
      </h1>
      <h1 className="text-[7vw] font-[Impact] -ml-.05">Designer</h1>
      <h1 className="text-[3vw] font-[Impact]">To Hire</h1>
    </div>
  );
};

export default Tilttext;
