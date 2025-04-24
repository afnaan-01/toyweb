import React from "react";

const BigHero = () => {
  return (
    <div className="w-full max-w-[1400px] mx-auto my-0 px-4">
      <div className="w-full h-full bg-amber-500 flex flex-col lg:flex-row justify-between items-center lg:items-stretch px-6 lg:px-16 py-8 lg:py-0 rounded-3xl">
        <div className="text-white w-full lg:w-2/5 flex flex-col justify-center gap-3 lg:gap-6">
          <div className="bg-yellow-300 text-black w-fit px-2 py-1 rounded-md">
            <p>Free Delivery on Orders Over $10</p>
          </div>
          <h2 className="text-4xl lg:text-6xl font-bold my-2 lg:my-4">
            Find The Best Toys For Your Kids
          </h2>
          <p className="text-sm lg:text-base">
            Just Incredible Toys for your Kids
          </p>
          <button className="w-fit px-5 py-2 rounded-3xl bg-white text-gray-500 mt-1 cursor-pointer flex items-center">
            <span>Shop Now</span>
            <span className="ml-2">
              <i className="ri-arrow-right-long-line"></i>
            </span>
          </button>
        </div>

        <div className="h-64 lg:h-full mt-8 lg:mt-0 lg:w-3/5 flex justify-center items-center">
          <img src="category/img7.png" alt="" className="h-full object-contain" />
        </div>
      </div>

    </div>
  );
};

export default BigHero;