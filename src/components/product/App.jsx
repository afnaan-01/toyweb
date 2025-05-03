import React from 'react';
import Navbar from "@/components/navbar/App";
import Directory from '../collection/Directory';

const App = () => {
  return (
    <div className='w-full'>
       <Navbar/>
       <Directory/>
    </div>
  );
};

export default App;