

const App = () => {
    const categories = [
        { name: "Games & Play", image: "category/img1.png" },
        { name: "Indoor Play", image: "category/img2.png" },
        { name: "Kids Books", image: "category/img3.png" },
        { name: "Rockers & Rides", image: "category/img4.png" },
        { name: "Dolls", image: "category/img5.png" },
        { name: "Toy Figurs", image: "category/img6.png" },
    ];

    return (
        <section className="bg-teal-500 py-12 text-center flex flex-col items-center mt-3">
            <h2 className="text-3xl font-bold text-white">Shop by Categories</h2>
            <p className="text-white text-sm mt-2">Lorem ipsum dolor sit amet consectetur. Id fames there are many vulputate eget dolor.</p>
            <div className="mt-6 grid md:grid-cols-4 gap-6 max-w-[1400px] w-full overflow-x-auto">
                {categories.map((category, index) => (
                    <div key={index} className="bg-white p-6 rounded-xl shadow-lg text-center">
                        <div className="flex justify-center">
                            <img src={category.image} alt={category.name} className="w-20 h-20 object-contain mx-auto" />
                        </div>
                        <p className="mt-3 text-lg font-semibold text-gray-800 text-center">{category.name}</p>
                    </div>
                ))}
            </div>

            {/* Floating Cart */}
            <div className="fixed bottom-10 right-10 bg-teal-600 text-white px-4 py-3 rounded-lg flex flex-col items-center shadow-lg">
                <span className="text-lg">🛒</span>
                <p className="text-sm">0 Item</p>
                <p className="text-white text-sm">$0.00</p>
            </div>
        </section>
    );
}


export default App;