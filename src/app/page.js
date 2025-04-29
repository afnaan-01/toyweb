"use client"
import App from "@/components/app/App";
import useSetting from "@/context/SettingContext";
import Image from "next/image";

import { useState } from "react";

export default function Home() {

  const {font, setFont} = useSetting();

  return (
      <div className={`font-baloo-all ${font}`}>
        <App />
      </div>
  );
}
