import React from 'react'
import { FiShoppingCart } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addToCart } from '../../redux/features/cart/cartSlice'

const BookCard = ({book}) => {
    const dispatch = useDispatch();

    const handleAddToCart = (product) => {
        dispatch(addToCart(product))
    }
    
  return (
    <div className="rounded-xl shadow-lg p-4 bg-white hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
        <div className="flex flex-col sm:flex-row sm:items-center sm:h-72 gap-4">
            <div className="sm:h-72 sm:flex-shrink-0 border rounded-lg overflow-hidden">
                <Link to={`/books/${book._id}`}>
                <img
                src={`${getImgUrl(book.coverImage)}`}
                alt={book.title}
                className="w-full h-full object-cover p-2 rounded-lg cursor-pointer hover:scale-105 transition-transform duration-200"/>
                </Link>
            </div>
            
            <div className="flex flex-col justify-between">
                <div>
                    <Link to={`/books/${book._id}`}><h3 className="text-xl font-semibold text-gray-800 hover:text-blue-600 transition-colors duration-200 mb-3">
                        {book.title}
                    </h3></Link>
                    <p className="text-gray-600 mb-4">{book?.description.length > 80 ? `${book.description.slice(0, 80)}...` : book?.description}</p>
                    <p className="font-medium text-gray-800 mb-4">
                        ${book?.newPrice} <span className="line-through text-gray-400 ml-2">${book?.oldPrice}</span>
                    </p>
                </div>
                <button 
                onClick={() => handleAddToCart(book)}
                className="bg-amber-400 text-gray-900 px-6 py-2 rounded-lg font-semibold flex items-center gap-2 hover:bg-amber-500 transition-all duration-200 transform hover:scale-105">
                    <FiShoppingCart />
                    <span>Add to Cart</span>
                </button>
            </div>
        </div>
    </div>
  )
}

export default BookCard