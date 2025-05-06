"use client"

import React from 'react';
import ProductPage from "@/components/product/App";
import { SettingProvider } from '@/context/SettingContext';
import useSetting from '@/context/SettingContext';

const Page = () => {

  
  const {font, setFont} = useSetting();

  return (
    <>
      <div className={`font-baloo-all ${font}`}>
        <ProductPage />
      </div>
    </>
  );
};

export default Page;