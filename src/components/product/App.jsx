import React, { useState } from 'react';
import Navbar from "@/components/navbar/App";
import Directory from '../collection/Directory';
import Footer from '../footer/App';

const App = () => {

  const [desActive, setDesActive] = useState(true);

  return (
    <div className='w-full'>
      <Navbar />
      <Directory />

      <div className='w-full max-w-[1400px] mx-auto py-5 px-3'>
        {/* <div className='w-full border rounded-2xl overflow-x-auto overflow-y-hidden p-1.5 flex space-x-4 snap-x snap-mandatory'>
           <img src="category/img2.png" alt="" className='w-full shrink-0 snap-start' />
           <img src="category/img2.png" alt="" className='w-full shrink-0 snap-start' />
         </div>

         <div>
           <h2 className='text-3xl font-bold'>Kids Toy, Fun Puzzle</h2>
         </div> */}


        <div className="py-6 w-full grid md:grid-cols-2 gap-8 justify-between">
          {/* Left: Image Section */}
          <div className="bg-white rounded-xl p-4 shadow-md">
            <div className="w-full rounded-2xl overflow-x-auto overflow-y-hidden p-1.5 flex space-x-4 snap-x snap-mandatory scroll-smooth">
              <img
                src="category/img2.png" // Replace with your actual path
                alt="Plush Toy"
                className="rounded-xl w-full shrink-0 snap-start"
              />
              <img
                src="category/img2.png" // Replace with your actual path
                alt="Plush Toy"
                className="rounded-xl w-full shrink-0 snap-start"
              />
            </div>
          </div>

          {/* Right: Product Info */}
          <div className="space-y-5">
            {/* Rating */}
            <div className="flex items-center gap-1 text-yellow-400 text-lg">
              <i className="ri-star-fill"></i>
              <i className="ri-star-fill"></i>
              <i className="ri-star-fill"></i>
              <i className="ri-star-fill"></i>
              <i className="ri-star-fill"></i>
              <span className="text-sm text-gray-500 ml-2">(1 customer review)</span>
            </div>

            {/* Title */}
            <h2 className="text-3xl font-bold text-slate-800 leading-snug">
              Becca: Rev Up the Playtime Excitement!
            </h2>

            {/* Share */}
            <div>
              <h3 className="font-semibold mb-1">Share:</h3>
              <div className="flex gap-3 text-slate-700">
                <i className="ri-facebook-line text-lg cursor-pointer"></i>
                <i className="ri-twitter-line text-lg cursor-pointer"></i>
                <i className="ri-linkedin-line text-lg cursor-pointer"></i>
                <i className="ri-pinterest-line text-lg cursor-pointer"></i>
                <i className="ri-whatsapp-line text-lg cursor-pointer"></i>
              </div>
            </div>

            {/* Description */}
            <p className="text-base text-gray-600">
              Lorem ipsum dolor sit amet consectetur. Nunc sit morbi turpis sed volutpat egestas.
              Mollis scelerisque a sem morbi sed donec eu. Dui platea scelerisque ut posuere.
            </p>

            {/* Price */}
            <div className="text-3xl font-semibold text-slate-800">$54.00</div>
            <div className="text-green-500 font-medium flex items-center gap-1">
              <i className="ri-checkbox-circle-line text-lg"></i> In stock
            </div>



            {/* Quantity + Wishlist */}
            <div className="flex items-center gap-3">
              <div className="flex items-center border rounded">
                <button className="px-2 py-1 text-xl">-</button>
                <span className="px-4">1</span>
                <button className="px-2 py-1 text-xl">+</button>
              </div>

              <button className="w-10 h-10 rounded-md bg-white border flex items-center justify-center text-lg">
                <i className="ri-heart-line"></i>
              </button>

            </div>

            {/* Cart and Shop */}
            <div className="flex gap-3">
              <button className="border px-5 py-2 rounded-md flex items-center gap-2 cursor-pointer">
                <i className="ri-shopping-cart-line"></i> Add to cart
              </button>
              <button className="bg-teal-500 text-white px-5 py-2 rounded-md flex items-center gap-2 hover:bg-teal-600 cursor-pointer">
                <i class="ri-shopping-bag-line"></i> Shop Now
              </button>
            </div>

            {/* Extra Info */}
            <div className="bg-white p-4 rounded-lg shadow-sm space-y-2 text-sm text-gray-600">
              <div><strong>SKU:</strong> BG-1024</div>
              <div><strong>Category:</strong> Kids Books</div>
              <div><strong>Tags:</strong> 4–5 years, 8–9 years</div>
              <div><strong>MFG:</strong> 05/01/2024</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="w-full bg-white rounded-lg p-4 shadow-sm">
          <div className="flex gap-4 justify-center mb-4">

            <button
              className={`${desActive ? "bg-teal-500 text-white" : "bg-gray-100 text-gray-700"} px-5 py-2 rounded-full`}
              onClick={() => setDesActive(true)}>Description</button>

            <button
             className={`${!desActive ? "bg-teal-500 text-white" : "bg-gray-100 text-gray-700"} px-5 py-2 rounded-full`}
             onClick={()=> setDesActive(false)}
             >Reviews</button>

          </div>

          <div>

            {
              desActive && (
                <p className="text-gray-600 text-base">
                  Lorem ipsum dolor sit amet consectetur. Dui elit hac massa nulla nibh neque.
                  Tellus convallis et viverra mattis senectus urna risus velit...
                </p>
              )
              ||
              (
                <div>
                  <p className='text-center'>No Reviews</p>
                </div>
              )

            }

          </div>

        </div>

      </div>

      <Footer/>
    </div>
  );
};

export default App;