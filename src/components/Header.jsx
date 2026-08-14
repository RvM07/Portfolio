import React from 'react'
import { CgMenuGridO } from "react-icons/cg";

const Header = () => {
  return (
    <div className="fixed w-full z-10 p-15 flex items-center justify-end">
        <button className="bg-black shadow-lg shadow-black border-4 rounded-full px-4 py-1 font-[Poppins] font-bold hover:bg-gray-700">Hire Me</button>
        <h1 className="text-4xl text-gray-500 font-bold ml-2"><CgMenuGridO /></h1>
    </div>
  )
}

export default Header