import React from "react";
import "remixicon/fonts/remixicon.css";

const SidePanel = () => {
  return (
    <div className="flex bg-white w-full md:w-full lg:w-[35%] h-screen shadow-lg hidden">
      {/* Left Sidebar */}
      <div className="bg-teal-500 w-20 flex flex-col items-center justify-between py-4 text-white">
        <div className="space-y-4">
          <button className="bg-white text-teal-500 p-2 rounded shadow">
            <i className="ri-close-line text-xl"></i>
          </button>
          <div className="relative">
            <i className="ri-shopping-bag-line text-xl"></i>
            <span className="absolute -top-2 -right-2 text-xs bg-orange-500 rounded-full px-1">0</span>
          </div>
          <div className="relative">
            <i className="ri-loop-right-line text-xl"></i>
            <span className="absolute -top-2 -right-2 text-xs bg-orange-500 rounded-full px-1">0</span>
          </div>
          <div className="relative">
            <i className="ri-heart-line text-xl"></i>
            <span className="absolute -top-2 -right-2 text-xs bg-orange-500 rounded-full px-1">0</span>
          </div>
          <i className="ri-user-line text-xl"></i>
          <i className="ri-search-line text-xl"></i>
        </div>

        <div className="space-y-4 text-xl">
          <i className="ri-facebook-line"></i>
          <i className="ri-twitter-line"></i>
          <i className="ri-pinterest-line"></i>
          <i className="ri-instagram-line"></i>
          <i className="ri-tiktok-line"></i>
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 bg-white px-6 pt-8">
        <div className="flex gap-4 mb-6">
          <div className="flex items-center border rounded px-4 py-2 w-60">
            <span className="text-gray-500 mr-2">Select Category</span>
            <i className="ri-arrow-down-s-line ml-auto"></i>
          </div>
          <input
            type="text"
            className="border rounded px-4 py-2 flex-1"
            placeholder="Type Your Products..."
          />
        </div>

        <nav className="space-y-4">
          {[
            "Home",
            "Shop",
            "Vendor",
            "Pages",
            "Elements",
            "Blog",
            "Contact"
          ].map((item) => (
            <div key={item} className="flex justify-between items-center">
              <span className={`font-medium ${item === "Elements" ? "text-teal-500" : "text-black"}`}>
                {item}
              </span>
              <i className="ri-add-line text-teal-500 text-xl"></i>
            </div>
          ))}
        </nav>

        <div className="mt-10 border rounded-lg p-4 text-sm text-gray-700 space-y-2">
          <p>09 Apr, 2025</p>
          <p>6391 Elgin St. Celina, Delaware 10299</p>
          <p>info@gmail.com</p>
          <p>+888-0000-000</p>
        </div>
      </div>
    </div>
  );
};

export default SidePanel;
