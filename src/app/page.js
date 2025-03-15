"use client"
import App from "@/components/app/App";
import Image from "next/image";

import { useState } from "react";

export default function Home() {

  const [font, setFont] = useState("");

  return (
    <div className={`font-baloo-all ${font}`}>
      <App setFont={setFont} />
    </div>
  );
}
