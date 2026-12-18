import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../redux/features/cart/cartSlice';
import getImgUrl from '../../utils/getImgUrl';

const SingleBook = () => {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    fetch('/data/books.json')
      .then((res) => res.json())
      .then((data) => {
        const foundBook = data.find((b) => b._id === id);
        setBook(foundBook);
        setIsLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching book:', error);
        setIsLoading(false);
      });
  }, [id]);

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  };

  if (isLoading) return <div className="text-center text-gray-600 font-nunito">Loading...</div>;
  if (!book) return <div className="text-center text-red-500 font-nunito">Book not found</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-amber-100 p-6">
      <div className="max-w-4xl mx-auto bg-white shadow-2xl rounded-xl p-6">
        <div className="flex flex-col md:flex-row gap-6">
          <div className="md:w-1/3">
            <img
              src={`${getImgUrl(book.coverImage)}`}
              alt={book.title}
              className="w-full rounded-lg shadow-lg object-cover transition-transform duration-300 hover:scale-105"
            />
          </div>
          <div className="md:w-2/3">
            <h2 className="text-3xl font-bold text-gray-800 mb-4 font-montserrat">{book.title}</h2>
            <p className="text-gray-600 mb-4 font-nunito">{book.description}</p>
            <p className="text-gray-600 mb-2 font-nunito">
              <strong>Category:</strong> {book.category}
            </p>
            <p className="text-gray-800 font-bold mb-4 font-nunito">
              ${book.newPrice} <span className="line-through text-gray-400 ml-2">${book.oldPrice}</span>
            </p>
            <button
              onClick={() => handleAddToCart(book)}
              className="bg-amber-400 text-gray-900 px-6 py-3 rounded-lg font-semibold flex items-center gap-2 hover:bg-amber-500 transition-all duration-200 transform hover:scale-105 font-nunito"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleBook;