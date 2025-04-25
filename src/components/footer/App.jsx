import React from "react";

const Footer = () => {
    return (
        <footer className="bg-gray-50 py-10">
            <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
                {/* Logo and Contact Info */}
                <div>
                    <h1 className="text-2xl font-bold text-orange-500">Toyup</h1>
                    <p className="text-gray-600 mt-4">
                        Lorem ipsum dolor sit amet consectetur. Id fames there are many
                        vulputate eget dolor.
                    </p>
                    <ul className="mt-4 space-y-2 text-gray-600">
                        <li className="flex items-center">
                            <span className="material-icons text-orange-500 mr-2">place</span>
                            6391 Elgin St. Celina, Delaware 10299
                        </li>
                        <li className="flex items-center">
                            <span className="material-icons text-orange-500 mr-2">phone</span>
                            +000-1234-456789
                        </li>
                        <li className="flex items-center">
                            <span className="material-icons text-orange-500 mr-2">email</span>
                            toyup@gmail.com
                        </li>
                        <li className="flex items-center">
                            <span className="material-icons text-orange-500 mr-2">business</span>
                            +000-1234-55000
                        </li>
                    </ul>
                </div>

                {/* Services */}
                <div>
                    <h2 className="text-lg font-bold text-gray-800">Services</h2>
                    <div className="w-10 h-1 bg-orange-500 mt-2 mb-4"></div>
                    <ul className="space-y-2 text-gray-600">
                        <li>Service Offerings</li>
                        <li>How It Works</li>
                        <li>Pricing Table</li>
                        <li>Service Areas</li>
                        <li>Service FAQs</li>
                        <li>Contact Information</li>
                    </ul>
                </div>

                {/* Customer Support */}
                <div>
                    <h2 className="text-lg font-bold text-gray-800">Customer Support</h2>
                    <div className="w-10 h-1 bg-orange-500 mt-2 mb-4"></div>
                    <ul className="space-y-2 text-gray-600">
                        <li>Contact Us</li>
                        <li>Store List</li>
                        <li>Opening Hours</li>
                        <li>Returns & Exchanges</li>
                        <li>Refund and Returns</li>
                        <li>Privacy Policy</li>
                    </ul>
                </div>

                {/* Newsletter */}
                <div>
                    <h2 className="text-lg font-bold text-gray-800">
                        Subscribe Our Newsletter
                    </h2>
                    <div className="w-10 h-1 bg-orange-500 mt-2 mb-4"></div>
                    <p className="text-gray-600">
                        With our newsletter, you'll never miss an important update.
                    </p>
                    <div className="mt-4 flex items-center">
                        <input
                            type="email"
                            placeholder="Email Address"
                            className="flex-1 px-4 py-2 border border-gray-300 rounded-l-md focus:outline-none"
                        />
                        <button className="bg-orange-500 text-white px-4 py-2 rounded-r-md">
                            <span className="material-icons">arrow_forward</span>
                        </button>
                    </div>
                    <div className="flex space-x-4 mt-6 text-gray-600">
                        <span className="material-icons cursor-pointer">facebook</span>
                        <span className="material-icons cursor-pointer">twitter</span>
                        <span className="material-icons cursor-pointer">linkedin</span>
                        <span className="material-icons cursor-pointer">instagram</span>
                        <span className="material-icons cursor-pointer">tiktok</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;