import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { clearCart } from '../../redux/features/cart/cartSlice';
import Swal from 'sweetalert2';
import { useAuth } from '../../context/AuthContext';

const CheckoutPage = () => {
  const cartItems = useSelector((state) => state.cart.cartItems);
  const dispatch = useDispatch();
  const totalPrice = cartItems
    .reduce((acc, item) => acc + item.newPrice * (item.quantity || 1), 0)
    .toFixed(2);
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
  } = useForm();

  const [isChecked, setIsChecked] = useState(false);

  const onSubmit = async (data) => {
    const newOrder = {
      _id: `order-${Date.now()}`,
      name: data.name,
      email: currentUser?.email,
      address: {
        city: data.city,
        country: data.country,
        state: data.state,
        zipcode: data.zipcode,
      },
      phone: data.phone,
      productIds: cartItems.map((item) => item._id),
      totalPrice: totalPrice,
    };

    // Store order in localStorage
    const existingOrders = JSON.parse(localStorage.getItem('orders') || '[]');
    localStorage.setItem('orders', JSON.stringify([...existingOrders, newOrder]));
    dispatch(clearCart());

    Swal.fire({
      title: 'Order Placed',
      text: 'Your order has been successfully placed!',
      icon: 'success',
      confirmButtonColor: '#3085d6',
    });
    navigate('/orders');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-amber-100 p-6 flex items-center justify-center">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-gray-800 font-montserrat">Cash On Delivery</h2>
          <p className="text-gray-600 mt-1 font-nunito">Total Price: ${totalPrice}</p>
          <p className="text-gray-600 font-nunito">Items: {cartItems.length}</p>
        </div>
        <div className="bg-white rounded-xl shadow-2xl p-6 md:p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="grid gap-6 text-sm lg:grid-cols-3">
            <div className="text-gray-600">
              <p className="font-semibold text-lg font-montserrat">Personal Details</p>
              <p className="font-nunito">Please fill out all the fields.</p>
            </div>
            <div className="lg:col-span-2 space-y-4">
              <div>
                <label htmlFor="name" className="block text-gray-600 font-semibold mb-1 font-nunito">
                  Full Name
                </label>
                <input
                  {...register('name', { required: true })}
                  type="text"
                  name="name"
                  id="name"
                  className="h-10 w-full rounded-lg border border-gray-300 px-4 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 font-nunito"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-gray-600 font-semibold mb-1 font-nunito">
                  Email Address
                </label>
                <input
                  {...register('email')}
                  type="text"
                  name="email"
                  id="email"
                  className="h-10 w-full rounded-lg border border-gray-300 px-4 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 font-nunito"
                  disabled
                  defaultValue={currentUser?.email}
                  placeholder="email@domain.com"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-gray-600 font-semibold mb-1 font-nunito">
                  Phone Number
                </label>
                <input
                  {...register('phone', { required: true })}
                  type="number"
                  name="phone"
                  id="phone"
                  className="h-10 w-full rounded-lg border border-gray-300 px-4 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 font-nunito"
                  placeholder="+123 456 7890"
                />
              </div>
              <div>
                <label htmlFor="address" className="block text-gray-600 font-semibold mb-1 font-nunito">
                  Address / Street
                </label>
                <input
                  {...register('address', { required: true })}
                  type="text"
                  name="address"
                  id="address"
                  className="h-10 w-full rounded-lg border border-gray-300 px-4 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 font-nunito"
                />
              </div>
              <div className="grid md:grid-cols-5 gap-4">
                <div className="md:col-span-2">
                  <label htmlFor="city" className="block text-gray-600 font-semibold mb-1 font-nunito">
                    City
                  </label>
                  <input
                    {...register('city', { required: true })}
                    type="text"
                    name="city"
                    id="city"
                    className="h-10 w-full rounded-lg border border-gray-300 px-4 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 font-nunito"
                  />
                </div>
                <div className="md:col-span-2">
                  <label htmlFor="country" className="block text-gray-600 font-semibold mb-1 font-nunito">
                    Country / Region
                  </label>
                  <div className="h-10 bg-gray-50 flex border border-gray-200 rounded-lg items-center">
                    <input
                      {...register('country', { required: true })}
                      name="country"
                      id="country"
                      placeholder="Country"
                      className="px-4 w-full bg-transparent focus:outline-none font-nunito"
                    />
                    <button type="button" className="px-2 text-gray-400 hover:text-red-600">
                      <svg
                        className="w-4 h-4 fill-current"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                      </svg>
                    </button>
                    <button type="button" className="px-2 border-l border-gray-200 text-gray-400 hover:text-blue-600">
                      <svg
                        className="w-4 h-4 fill-current"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="18 15 12 9 6 15"></polyline>
                      </svg>
                    </button>
                  </div>
                </div>
                <div className="md:col-span-1">
                  <label htmlFor="zipcode" className="block text-gray-600 font-semibold mb-1 font-nunito">
                    Zipcode
                  </label>
                  <input
                    {...register('zipcode', { required: true })}
                    type="text"
                    name="zipcode"
                    id="zipcode"
                    className="h-10 w-full rounded-lg border border-gray-300 px-4 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 font-nunito"
                  />
                </div>
              </div>
              <div className="mt-4">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    name="billing_same"
                    id="billing_same"
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    onChange={(e) => setIsChecked(e.target.checked)}
                  />
                  <label htmlFor="billing_same" className="ml-2 text-sm text-gray-600 font-nunito">
                    I agree to the{' '}
                    <Link className="text-blue-600 hover:text-blue-800 underline">Terms & Conditions</Link> and{' '}
                    <Link className="text-blue-600 hover:text-blue-800 underline">Shopping Policy</Link>.
                  </label>
                </div>
              </div>
              <div className="text-right mt-6">
                <button
                  disabled={!isChecked}
                  className={`w-full md:w-auto px-6 py-3 rounded-lg font-semibold text-white font-nunito ${
                    isChecked
                      ? 'bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900'
                      : 'bg-gray-400 cursor-not-allowed'
                  } transition-all duration-200 transform hover:scale-105`}
                >
                  Place an Order
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;