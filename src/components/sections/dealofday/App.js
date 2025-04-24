import Card from "@/components/ui/card/App"

const App = () => {
    return (
        <div className="w-full bg-[#ffeeda] flex justify-center py-10 px-4">
            <div className="w-full max-w-[1400px]">

                <div className="flex justify-between items-center p-4 w-full my-4">
                    <h2 className="text-4xl font-bold text-gray-900">Deal of The Day</h2>
                    <button className="flex items-center gap-2 px-4 py-2 bg-white text-gray-700 border rounded-full shadow-sm hover:bg-gray-100">
                        Explore all <span className="text-lg">&rarr;</span>
                    </button>
                </div>

                <div className="w-full flex justify-between">
                     <div className="w-[48%]">
                        <Card portrait={true} />
                     </div>
                     <div className="w-[48%] ">
                        <Card portrait={true} />
                     </div>
                </div>
            </div>
        </div>
    )
}

export default App;