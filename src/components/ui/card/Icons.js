

const Icons = ({ floating }) => {
    return (
        <div className={`flex ${floating ? "absolute top-2 right-2 flex-col" : "gap-2"}  space-y-2`}>

            {
                [<i className="ri-heart-line"></i>, <i className="ri-eye-line"></i>].map((icon, index) => <button key={index} className="bg-white
                border-[0.3px] border-gray-300 p-2 w-11 h-11 rounded-full flex justify-center items-center cursor-pointer hover:bg-teal-500 hover:text-white text-xl transition-all duration-500 ease-in-out">{icon}
                </button>)
            }

        </div>
    )
}


export default Icons;