import ItemCard from '@/components/ui/card/ItemCard';
import React from 'react';

const App = () => {
  return (
    <div className='w-full max-w-[1400px] mx-auto py-10 px-4 border border-gray-400 rounded-2xl mt-5'>
         <h2 className='text-3xl'>Special Items</h2>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 my-2'>
              <ItemCard/>
              <ItemCard/>
              <ItemCard/>
              <ItemCard/>
              <ItemCard/>
              <ItemCard/>
        </div>
    </div>
  );
};

export default App;