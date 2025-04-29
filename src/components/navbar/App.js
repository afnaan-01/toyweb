"use client"

import Topbar from "./Topbar";
import Leftbar from "./Leftbar"
import Rightbar from "./Rightbar";
import useSetting from "@/context/SettingContext";
import { useState } from "react";


const App = () => {

    const { font, setFont } = useSetting();

    const iconCss = "relative w-10 h-10 flex justify-center items-center bg-teal-600 rounded-full cursor-pointer";
    const notifiCss = "absolute -top-1 -right-1 bg-orange-500 text-xs px-1 rounded-full";

    return (
        <>
            <header className="bg-teal-500 text-white flex flex-col items-center [@media(max-width:1024px)]:hidden">

                <Topbar />
                {/* Main Navbar */}
                <div className="flex justify-between items-center gap-5 px-4 py-4 max-w-[1400px] w-full m-x">
                    <Leftbar />
                    <Rightbar />
                </div>
            </header>

            <header className="flex justify-between items-center py-4 px-4 text-white lg:hidden">
                {/* Logo */}
                <div className="text-3xl font-bold text-yellow-400">Toy
                    <span className="text-yellow-400">Web</span>
                </div>

                {/* Icons Bar */}
                <div className="flex items-center space-x-2">
                <div className={iconCss } >
                    <i className="ri-refresh-line"></i>
                    <span className={notifiCss}>0</span>
                </div>
                <div className={iconCss}>
                    <i className="ri-heart-line"></i>
                    <span className={notifiCss}>0</span>
                </div>
                <div className={iconCss } onClick={()=> setFont("")}>
                    <i className="ri-luggage-cart-line"></i>
                    <span className={notifiCss}>0</span>
                </div>
                {/* <div className={iconCss } onClick={()=> setFont("")}>
                    <i className="ri-luggage-cart-line"></i>
                    <span className="absolute -top-2 -right-2 bg-orange-500 text-xs px-1 rounded-full">0</span>
                </div> */}
                <span onClick={()=> setFont("baloo-2-all")} className={iconCss}>☰</span>
            </div>
            </header>
        </>
    );
}

export default App;