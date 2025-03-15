"use client"

import Topbar from "./Topbar";
import Leftbar from "./Leftbar"
import Rightbar from "./Rightbar";
import { useState } from "react";


const App = ({setFont}) => {

    return (
        <header className="bg-teal-500 text-white flex flex-col items-center">
           
            <Topbar />
            {/* Main Navbar */}
            <div className="flex justify-between items-center gap-5 py-4 max-w-[1400px] w-full m-x">
               <Leftbar />
               <Rightbar setFont={setFont} />
            </div>
        </header>
    );
}

export default App;