"use client"
import App from "@/components/app/App";
import { SettingProvider } from "@/settingcontext/SettingContext";
import Image from "next/image";

import { useState } from "react";

export default function Home() {

  const [font, setFont] = useState("");

  return (
    <div className={`font-baloo-all ${font}`}>
      <SettingProvider value={{ font, setFont }}>
        <App setFont={setFont} />
      </SettingProvider>
    </div>
  );
}
