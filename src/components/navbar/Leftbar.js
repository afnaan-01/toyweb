"use client"
import { useRef, useState, useEffect } from "react";

const Leftbar = () => {

    return (
        <>
            {/* Logo */}
            <div className="text-3xl font-bold">Toy<span className="text-yellow-400">Web</span></div>

            {/* Search Bar */}
            <div className="flex items-center bg-white rounded-full overflow-hidden flex-grow py-1.5 pr-1.5 flex-shrink">
                <button className="px-4 py-2 border-r text-black flex items-center space-x-2">
                    <span>Select Category</span>
                </button>
                <input
                    type="text"
                    placeholder="Type Your Products ..."
                    className=" px-4 py-2 focus:outline-none text-gray-600 flex-grow text-lg"
                />
                <button className="h-10 w-10 text-white rounded-full bg-teal-500" >
                    <i className="ri-search-line h-full w-full text-lg"></i>
                </button>
            </div>
        </>
    )
}

export default Leftbar;