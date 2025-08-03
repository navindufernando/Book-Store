import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';

const OrderPage = () => {
  const { currentUser } = useAuth();
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedOrders = JSON.parse(localStorage.getItem('orders') || '[]');
    setOrders(storedOrders.filter((order) => order.email === currentUser?.email));
    setIsLoading(false);
  }, [currentUser]);

  if (isLoading) return <div className="text-center text-gray-600 font-nunito">Loading...</div>;

  return (
    <div className="container mx-auto p-6 bg-gradient-to-br from-blue-100 to-amber-100">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 font-montserrat">Your Orders</h2>
      {orders.length === 0 ? (
        <div className="text-center text-gray-600 font-nunito">No orders found!</div>
      ) : (
        <div>
          {orders.map((order, index) => (
            <div key={order._id} className="border-b mb-4 pb-4 bg-white rounded-xl shadow-lg p-4">
              <p className="p-1 bg-blue-600 text-white w-10 rounded mb-1 font-nunito">#{index + 1}</p>
              <h2 className="font-bold text-gray-800 font-montserrat">Order ID: {order._id}</h2>
              <p className="text-gray-600 font-nunito">Name: {order.name}</p>
              <p className="text-gray-600 font-nunito">Email: {order.email}</p>
              <p className="text-gray-600 font-nunito">Phone: {order.phone}</p>
              <p className="text-gray-600 font-nunito">Total Price: ${order.totalPrice}</p>
              <h3 className="font-semibold mt-2 text-gray-800 font-montserrat">Address:</h3>
              <p className="text-gray-600 font-nunito">
                {order.address.city}, {order.address.state}, {order.address.country}, {order.address.zipcode}
              </p>
              <h3 className="font-semibold mt-2 text-gray-800 font-montserrat">Products Id:</h3>
              <ul>
                {order.productIds.map((productId) => (
                  <li key={productId} className="text-gray-600 font-nunito">{productId}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderPage;