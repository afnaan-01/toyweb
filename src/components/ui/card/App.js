const App = () => {
    return (
        <div className="border border-gray-200 rounded-lg shadow-md p-4 w-72 h-[380px] bg-white overflow-hidden">
            {/* Product Image & Action Buttons */}
            <div className="relative">
                <img
                    src="image.png"
                    alt="Product"
                    className="w-full h-48 object-cover rounded-lg"
                />
                <div className="absolute top-2 right-2 flex flex-col space-y-2">

                    {
                        [<i className="ri-heart-line"></i>, <i className="ri-eye-line"></i>].map((icon) => <button className="bg-white p-2 w-11 rounded-full shadow-md flex justify-center items-center cursor-pointer hover:bg-teal-500 hover:text-white text-xl transition-all duration-500 ease-in-out">{icon}
                        </button>)
                    }

                </div>
            </div>

            {/* Product Details */}
            <div className="relative bg-white hover:top-[-60px] pt-3 flex flex-col gap-0.5 top-0 transition-all duration-300">
                <p className="text-gray-500 text-sm">Indoor Play</p>
                <h3 className="font-bold text-lg">Galore: Rev Up The Playtimes Excitement!</h3>

                {/* Rating */}
                <div className="flex items-center space-x-1 text-yellow-500 mt-1">
                    <span>⭐</span><span>⭐</span><span>⭐</span><span>⭐</span><span>⭐</span>
                    <span className="text-gray-500 text-sm">(5.00)</span>
                </div>

                {/* Price */}
                <div className="mt-2 text-xl font-bold text-teal-600">
                    $46.00 <span className="text-gray-400 line-through text-sm">$56.00</span>
                </div>

                {/* Add to Cart Button */}
                <button className="group mt-4 w-full bg-teal-500 text-white py-2 rounded-full flex items-center justify-center space-x-2 hover:bg-amber-500 cursor-pointer transition-all duration-300">
                    <span><i className="ri-luggage-cart-line group-hover"></i></span>
                    <span>Add To Cart</span>
                </button>
            </div>
        </div>
    );
}

export default App;