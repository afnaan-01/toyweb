"use client";

import { createContext, useContext } from "react";
import { useState } from "react";
import { useEffect } from "react";

const SettingContext = createContext();

const SettingProvider = ({ children }) => {

    const [font, setFont] = useState("");

    return (
        <SettingContext.Provider value={{ font, setFont }}>
            {children}
        </SettingContext.Provider>
    )
}

const useSetting = () => useContext(SettingContext);

export { SettingContext, SettingProvider };
export default useSetting;