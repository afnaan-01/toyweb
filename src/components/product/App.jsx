import React from 'react';
import Navbar from "@/components/navbar/App";
import Directory from '../collection/Directory';

const App = () => {
  return (
    <div className='w-full'>
       <Navbar/>
       <Directory/>

       <div className='w-full max-w-[1400px] mx-auto py-5 px-3'>
         <div className='w-full border rounded-2xl overflow-x-auto overflow-y-hidden p-1.5 flex space-x-4 snap-x snap-mandatory'>
           <img src="category/img2.png" alt="" className='w-full shrink-0 snap-start' />
           <img src="category/img2.png" alt="" className='w-full shrink-0 snap-start' />
         </div>

         <div>
           <h2 className='text-3xl font-bold'>Kids Toy, Fun Puzzle</h2>
         </div>
       </div>
    </div>
  );
};

export default App;