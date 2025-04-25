"use client"
import Card from "@/components/ui/card/App"
import { useState } from "react";
import PortraitCard from "@/components/ui/card/PortraitCard";
import LandscapeCard from "@/components/ui/card/LandscapeCard";
import { useEffect } from "react";

const App = () => {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const width = window.innerWidth;
        setIsMobile(width < 800); 
    })
   // Adjust the breakpoint as needed

    return (
        <div className="w-full bg-[#ffeeda] flex justify-center py-10 px-4">
            <div className="w-full max-w-[1400px]">

                <div className="flex justify-between items-center w-full my-4">
                    <h2 className="text-2xl font-bold text-gray-900">Deal of The Day</h2>
                    <button className="flex items-center gap-2 px-3 py-1 bg-white text-gray-700 border rounded-full shadow-sm hover:bg-gray-100">
                        Explore all <span className="text-lg">&rarr;</span>
                    </button>
                </div>

                <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <div className="">
                        {isMobile ? <PortraitCard /> : <LandscapeCard />}
                    </div>
                    <div className="">
                        {isMobile ? <PortraitCard /> : <LandscapeCard />}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default App;