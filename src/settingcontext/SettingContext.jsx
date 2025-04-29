import { createContext, useContext } from "react";
import { useState } from "react";
import { useEffect } from "react";

const SettingContext = createContext();

const SettingProvider = ({ children}) =>{

    return(
        <SettingContext.Provider value={{}}>
            {children}
        </SettingContext.Provider>
    )
}

const useSetting = () => useContext(SettingContext);

export {SettingProvider};
export default useSetting;