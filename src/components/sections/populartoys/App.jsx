"use client"

import LandscapeCard from '@/components/ui/card/LandscapeCard';
import PortraitCard from '@/components/ui/card/PortraitCard';
import React, { useEffect } from 'react';

const App = () => {
    const [isMobile, setIsMobile] = React.useState(false);

    useEffect(() => {
        const width = window.innerWidth;
        setIsMobile(width < 800);
    }, [])

    return (
        <section className="w-full bg-[#ffeeda] px-4">
            <div className='w-full max-w-[1400px] mx-auto'>
                <div className="py-12 text-center flex flex-col items-center mt-3">
                    <h2 className="text-3xl font-bold">Explore Popular Toys</h2>
                    <p className="text-sm mt-2">We Provide Popular Toys for your children's satisfaction</p>

                    <div className='w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-2'>

                       <PortraitCard />
                       <PortraitCard />
                       <PortraitCard />
                       <PortraitCard />
                       <PortraitCard />
                       <PortraitCard />
                       <PortraitCard />
                       <PortraitCard />

                    </div>
                </div>
            </div>
        </section>
    );
};

export default App;