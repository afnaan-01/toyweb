const { defaultHead } = require("next/head");

const Topbar = () => {
    return (
        // Top Bar
        <div className="py-1 text-sm bg-teal-600 w-full flex justify-center">
            <div className="max-w-[1400px] w-full flex justify-between items-center mx-3">
                <div className="flex items-center space-x-4 gap-2">
                    <span className="flex items-center space-x-1">
                        <span className="text-lg"><i className="ri-truck-line"></i></span>
                        <span>Get free home delivery (Order More than $300)</span>
                    </span>
                    <span className="flex items-center space-x-1">
                        <span className="text-lg"><i className="ri-mail-ai-line"></i></span>
                        <span>info@gmail.com</span>
                    </span>
                </div>
                <div className="flex items-center space-x-4 gap-2">
                    <span className="flex items-center space-x-1">
                        <span><i className="ri-map-pin-2-line"></i></span>
                        <span>6391 Elgin St. Celina, Delaware 10299</span>
                    </span>
                    <span className="flex items-center space-x-1 cursor-pointer">
                        <span><i className="ri-user-3-line"></i></span> <span>Login</span>
                    </span>
                    <span className="flex items-center space-x-1 cursor-pointer">
                        <span><i className="ri-question-mark"></i></span> <span>Help</span>
                    </span>
                </div>
            </div>
        </div>
    );
}

export default Topbar;
