import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { HiMiniBars3BottomLeft, HiOutlineUser, HiOutlineHeart, HiOutlineShoppingCart} from "react-icons/hi2";
import { IoSearchOutline } from "react-icons/io5";
import avatarImg from "../assets/avatar.png"
import { useSelector } from 'react-redux';
import { useAuth } from '../context/AuthContext';

const navigation = [
    {name: "Dashboard", href:"/user-dashboard"},
    {name: "Orders", href:"/orders"},
    {name: "Cart Page", href:"/cart"},
    {name: "Check Out", href:"/checkout"},
]

const Navbar = () => {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false)
    const [searchQuery, setSearchQuery] = useState('');
    const navigate = useNavigate();
    const { currentUser, logout } = useAuth();
    const cartItems = useSelector(state => state.cart.cartItems);
    const wishlistItems = useSelector(state => state.wishlist.items);
    const cartCount = cartItems.reduce((total, item) => total + (item.quantity || 1), 0);

    const handleSearch = (event) => {
        event.preventDefault();
        const query = searchQuery.trim();
        navigate(query ? `/search?q=${encodeURIComponent(query)}` : '/search');
    };

    const handleLogout = async () => {
        await logout();
        setIsDropdownOpen(false);
        navigate('/');
    };

  return (
    <header className="max-w-screen-2xl mx-auto px-4 py-6 bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
        <nav className="flex justify-between items-center">
            <div className="flex items-center md:gap-12 gap-4">
                <Link to="/">
                <HiMiniBars3BottomLeft className="size-6 hover:text-amber-400 transition-colors duration-200" />
                </Link>

                <form onSubmit={handleSearch} className="relative sm:w-80 w-48">
                    <IoSearchOutline className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-200" />
                    <input 
                        type="text" 
                        value={searchQuery}
                        onChange={(event) => setSearchQuery(event.target.value)}
                        placeholder="Search books..." 
                        className="w-full py-2 pl-10 pr-4 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all duration-200" 
                    />
                </form>
            </div>

            <div className="relative flex items-center md:gap-4 gap-2">
                <div>
                    {
                        currentUser ? <>
                        <button onClick={() => setIsDropdownOpen(!isDropdownOpen)}>
                            <img src={avatarImg} alt="User Avatar" className={`size-8 rounded-full ${currentUser ? 'ring-2 ring-amber-400' : ''} transition-transform duration-200 hover:scale-105`}/>
                        </button>

                        {
                            isDropdownOpen && (
                                <div className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-lg z-40">
                                    <ul className="py-2">
                                        {
                                            navigation.map((item) => (
                                                <li key={item.name} onClick={() => setIsDropdownOpen(false)}>
                                                    <Link to={item.href} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200">
                                                        {item.name}
                                                    </Link>
                                                </li>
                                            ))
                                        }
                                        <li>
                                            <button
                                                type="button"
                                                onClick={handleLogout}
                                                className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50"
                                            >
                                                Sign out
                                            </button>
                                        </li>
                                    </ul>
                                </div>
                            )
                        }
                        </> : <Link to="/login"><HiOutlineUser className="size-6 hover:text-amber-400 transition-colors duration-200"/></Link>
                    }
                </div>
                
                <Link to="/wishlist" aria-label={`Wishlist with ${wishlistItems.length} books`} className="hidden sm:block hover:text-amber-400 transition-colors duration-200 relative">
                    <HiOutlineHeart className="size-6" />
                    {wishlistItems.length > 0 && (
                        <span className="absolute -right-3 -top-3 grid h-5 min-w-5 place-items-center rounded-full bg-amber-400 px-1 text-xs font-bold text-gray-900">
                            {wishlistItems.length}
                        </span>
                    )}
                </Link>
                <Link to="/cart" className="bg-amber-400 p-2 sm:px-6 flex items-center rounded-lg hover:bg-amber-500 transition-colors duration-200">
                    <HiOutlineShoppingCart className="text-gray-900" />
                    <span className="text-sm font-semibold sm:ml-2 text-gray-900">{cartCount}</span>
                </Link> 
            </div>
        </nav>
    </header>
  )
}

export default Navbar