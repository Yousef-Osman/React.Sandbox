import { useState } from 'react';
import { GrCodeSandbox } from "react-icons/gr";
import { NavLink } from 'react-router-dom';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <nav className="h-[65px] relative w-full px-6 md:px-16 lg:px-24 xl:px-32 flex items-center justify-between z-30 bg-violet-700 transition-all">

            <div className="h-14 flex items-center justify-center text-xl font-semibold text-gray-100 border-b border-b-gray-700 gap-2 pr-4">
                <GrCodeSandbox className="h-6 w-6" />
                <span>SANDBOX</span>
            </div>

            <ul className="text-white md:flex hidden items-center gap-10">
                <li><NavLink to="/" className="hover:text-white/70 transition">Home</NavLink></li>
                <li><NavLink to="/products" className="hover:text-white/70 transition">Products</NavLink></li>
                <li><NavLink to="/orders" className="hover:text-white/70 transition">Orders</NavLink></li>
            </ul>

            <button className="w-30 h-9 md:inline hidden bg-white hover:opacity-90 transition text-gray-700 rounded-md cursor-pointer">
                Get started
            </button>

            <button onClick={() => isOpen ? setIsOpen(false) : setIsOpen(true)} type="button" className="menu-btn inline-block md:hidden active:scale-90 transition">
                <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 30 30" fill="#fff">
                    <path d="M3 7a1 1 0 1 0 0 2h24a1 1 0 1 0 0-2zm0 7a1 1 0 1 0 0 2h24a1 1 0 1 0 0-2zm0 7a1 1 0 1 0 0 2h24a1 1 0 1 0 0-2z" />
                </svg>
            </button>

            <div className={`${isOpen ? 'inline' : 'hidden'} mobile-menu absolute top-[70px] left-0 w-full bg-linear-to-r from-indigo-700 to-violet-500 p-6 md:hidden`}>
                <ul className="flex flex-col space-y-4 text-white text-lg">
                    <li><NavLink to="/" className="text-sm">Home</NavLink></li>
                    <li><NavLink to="/products" className="text-sm">Products</NavLink></li>
                    <li><NavLink to="/orders" className="text-sm">Orders</NavLink></li>
                </ul>
                <button className="w-30 h-9 mt-6 inline md:hidden bg-white hover:opacity-90 transition text-gray-700 rounded-md cursor-pointer">
                    Get started
                </button>
            </div>
        </nav>
    )
}

export default Navbar