import React from 'react';

const facilityCard = ({card}) => {
    // console.log(card);
    return (
        <div className={`flex items-center p-4 ${card.color} rounded-lg shadow-md gap-2 py-8`}>
            <div className="flex-shrink-0">
                <div className="w-12 h-12 flex items-center justify-center bg-white rounded-full">
                    {/* <img
                        src="https://img.icons8.com/emoji/48/money-bag-emoji.png"
                        alt="Money Return Icon"
                        className="w-8 h-8"
                    /> */}
                    <i className={`${card.icon} text-2xl`}></i>
                </div>
            </div>
            <div className="ml-4 flex flex-col">
                <h3 className="text-lg font-semibold text-gray-800">{card.title}</h3>
                <p className=" text-gray-600">{card.subline}</p>
            </div>
        </div>
    );
};

export default facilityCard;