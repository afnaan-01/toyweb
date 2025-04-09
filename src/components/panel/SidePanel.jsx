import { useState } from "react";
import { FaShoppingBasket, FaSync, FaHeart, FaUser, FaSearch, FaFacebookF, FaXTwitter, FaPinterestP, FaInstagram, FaTiktok, FaPlus, FaTimes } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { IoClose } from "react-icons/io5";

export default function SidePanel() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="flex">
      {/* Left Side Icons */}
      <div className="bg-teal-500 w-20 min-h-screen flex flex-col items-center py-4 text-white">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="mb-6 bg-white text-teal-500 rounded p-2"
        >
          <IoClose size={24} />
        </button>
        <IconBadge icon={<FaShoppingBasket />} count={0} />
        <IconBadge icon={<FaSync />} count={0} />
        <IconBadge icon={<FaHeart />} count={0} />
        <IconBadge icon={<FaUser />} />
        <IconBadge icon={<FaSearch />} />

        {/* Logo */}
        <div className="rotate-90 text-white text-xl font-bold mt-6">Toyup</div>

        {/* Socials */}
        <div className="mt-auto flex flex-col gap-4 py-6">
          <FaFacebookF />
          <FaXTwitter />
          <FaPinterestP />
          <FaInstagram />
          <FaTiktok />
        </div>
      </div>

      {/* Right Content */}
      {isOpen && (
        <div className="bg-white w-full min-h-screen p-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="border rounded px-4 py-2">Select Category</div>
            <input
              className="border border-gray-200 p-2 rounded w-full"
              placeholder="Type Your Products ..."
            />
          </div>

          <nav className="space-y-4">
            {[
              "Home",
              "Shop",
              "Vendor",
              "Pages",
              "Elements",
              "Blog",
              "Contact",
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between border-b pb-2"
              >
                <span
                  className={
                    item === "Elements"
                      ? "text-teal-500 font-semibold"
                      : "text-black font-medium"
                  }
                >
                  {item}
                </span>
                <FaPlus className="text-teal-500" />
              </div>
            ))}
          </nav>

          {/* Contact Info */}
          <div className="mt-10 p-4 border rounded">
            <p className="mb-2">09 Apr, 2025</p>
            <p className="mb-2">6391 Elgin St. Celina, Delaware 10299</p>
            <p className="mb-2">info@gmail.com</p>
            <p>+888-0000-000</p>
          </div>
        </div>
      )}
    </div>
  );
}

function IconBadge({ icon, count }) {
  return (
    <div className="relative bg-teal-600 p-3 rounded-full my-2 hover:bg-teal-700 transition-all">
      {icon}
      {typeof count !== "undefined" && (
        <span className="absolute -top-1 -right-1 bg-orange-400 text-white text-xs px-1.5 rounded-full">
          {count}
        </span>
      )}
    </div>
  );
}