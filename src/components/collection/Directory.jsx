import React from 'react';

const Directory = () => {
  return (
    <div className='px-4 py-2 border-b-gray-300 w-full'>

      <div className='w-full max-w-[1400px] flex items-center justify-between'>
        <nav className='flex items-center space-x-2 text-sm text-gray-500'>
          <a href='/' className='hover:underline'>Home</a>
          <span className='text-gray-400'>›</span>
          <span className='text-teal-500'>Shop</span>
        </nav>
      </div>

    </div>
  );
};

export default Directory;