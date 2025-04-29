"use client"

import { SettingContext } from "@/context/SettingContext";
import useSetting from "@/context/SettingContext";

const Rightbar = () => {

    const { font, setFont } = useSetting();
    
    const iconCss = "relative w-10 h-10 flex justify-center items-center bg-teal-600 rounded-full cursor-pointer";
    const notifiCss = "absolute -top-1 -right-1 bg-orange-500 text-xs px-1 rounded-full";

    return (
        <>
            {/* Support Info */}
            <div className="flex items-center px-4 py-2 rounded-4xl space-x-2 border">
                <span><i className="ri-phone-line text-2xl"></i></span>
                <div>
                    <p className="text-xs">24/7 support:</p>
                    <p className="font-bold">+91 7023858590</p>
                </div>
            </div>

            {/* Icons */}
            <div className="flex items-center space-x-4">
                <div className={iconCss} >
                    <i className="ri-refresh-line"></i>
                    <span className={notifiCss}>0</span>
                </div>
                <div className={iconCss}>
                    <i className="ri-heart-line"></i>
                    <span className={notifiCss}>0</span>
                </div>
                <div className={iconCss} onClick={() => setFont("")}>
                    <i className="ri-luggage-cart-line"></i>
                    <span className={notifiCss}>0</span>
                </div>
                {/* <div className={iconCss } onClick={()=> setFont("")}>
                    <i className="ri-luggage-cart-line"></i>
                    <span className="absolute -top-2 -right-2 bg-orange-500 text-xs px-1 rounded-full">0</span>
                </div> */}
                <span onClick={() => setFont("baloo-2-all")} className={iconCss}>☰</span>
            </div>
        </>
    )
}

export default Rightbar;