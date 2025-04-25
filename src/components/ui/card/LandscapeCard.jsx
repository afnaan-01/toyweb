import Icons from "./Icons";

const LandscapeCard = () => {
    return (
        <div className="border border-gray-200 rounded-lg shadow-md p-4 w-72 h-[380px] bg-white overflow-hidden">
            {/* Product Image & Action Buttons */}
            <div className="relative w-full">
                <img
                    src="image.png"
                    alt="Product"
                    className="object-cover rounded-lg"
                />
                <Icons floating={true} />
            </div>

            {/* Product Details */}
            <div className="relative flex-1 bg-white hover:top-[-60px] pt-3 flex flex-col gap-0.5 top-0 transition-all duration-300">
                <p className="text-gray-500 text-sm">Indoor Play</p>
                <h3 className="font-bold text-lg">Galore: Rev Up The Playtimes Excitement!</h3>

                <div className="flex items-center space-x-1 text-yellow-500 mt-1">
                    <span>⭐</span><span>⭐</span><span>⭐</span><span>⭐</span><span>⭐</span>
                    <span className="text-gray-500 text-sm">(5.00)</span>
                </div>

                <div className="mt-2 text-xl font-bold text-teal-600">
                    $46.00 <span className="text-gray-400 line-through text-sm">$56.00</span>
                </div>

                <div className="flex content-center mt-4 gap-3">
                    <button className="group bg-teal-500 text-white rounded-full flex items-center justify-center space-x-2 hover:bg-amber-500 cursor-pointer transition-all duration-300 w-full py-2 px-6">
                        <span><i className="ri-luggage-cart-line group-hover"></i></span>
                        <span>Add To Cart</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LandscapeCard;
