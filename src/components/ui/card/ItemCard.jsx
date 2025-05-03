import React from "react";
import { useRouter } from "next/navigation";

const ItemCard = () => {
    const router = useRouter();
    const handleProduct = ()=>{
        router.push("/product");
    }
    return (
        <div className="flex flex-col rounded-lg p-4" onClick={handleProduct}>
            <div className="flex-shrink-0 w-full bg-blue-100 rounded-lg p-4">
                <img
                    src="image.png"
                    alt="Product"
                    className="w-24 h-24 object-contain mx-auto my-0"
                />
            </div>
            <div className="mt-4 flex flex-col">
                <span className="text-sm text-gray-500">Kids Books</span>
                <h3 className="text-lg font-semibold text-gray-800">
                    Harbors: Where Young Musicians Find Melody!
                </h3>
                <div className="flex items-center mt-1">
                    <span className="text-lg font-bold text-teal-500">$44.00</span>
                    <span className="text-sm text-gray-400 line-through ml-2">$54.00</span>
                </div>
            </div>
        </div>
    );
};

export default ItemCard;