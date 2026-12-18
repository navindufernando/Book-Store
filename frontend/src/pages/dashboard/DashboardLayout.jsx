import React from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import getBaseUrl from '../../utils/baseURL';
import { FaBook, FaTachometerAlt, FaSignOutAlt } from 'react-icons/fa';

const DashboardLayout = () => {
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await axios.post(`${getBaseUrl()}/api/auth/logout`, {}, {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`,
                    'Content-Type': 'application/json',
                },
            });
            localStorage.removeItem('token');
            navigate('/');
        } catch (error) {
            console.error('Logout error:', error);
        }
    };

    return (
        <div className="min-h-screen flex bg-gradient-to-br from-blue-100 to-amber-100">
            <aside className="w-64 bg-white shadow-2xl p-6 flex flex-col justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">Admin Dashboard</h2>
                    <nav className="space-y-2">
                        <Link to="/dashboard" className="flex items-center gap-2 p-2 text-gray-700 hover:bg-blue-600 hover:text-white rounded-lg transition-all duration-200">
                            <FaTachometerAlt className="text-lg" />
                            Dashboard
                        </Link>
                        <Link to="/dashboard/manage-books" className="flex items-center gap-2 p-2 text-gray-700 hover:bg-blue-600 hover:text-white rounded-lg transition-all duration-200">
                            <FaBook className="text-lg" />
                            Manage Books
                        </Link>
                        <Link to="/dashboard/add-new-book" className="flex items-center gap-2 p-2 text-gray-700 hover:bg-blue-600 hover:text-white rounded-lg transition-all duration-200">
                            <FaBook className="text-lg" />
                            Add Book
                        </Link>
                    </nav>
                </div>
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 p-2 text-gray-700 hover:bg-red-600 hover:text-white rounded-lg transition-all duration-200"
                >
                    <FaSignOutAlt className="text-lg" />
                    Logout
                </button>
            </aside>
            <main className="flex-1 p-6">
                <Outlet />
            </main>
        </div>
    );
};

export default DashboardLayout;