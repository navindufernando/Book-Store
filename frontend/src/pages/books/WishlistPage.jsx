import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { clearWishlist, toggleWishlist } from '../../redux/features/wishlist/wishlistSlice';
import getImgUrl from '../../utils/getImgUrl';

const WishlistPage = () => {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.wishlist.items);

  return (
    <section className="py-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">Your collection</p>
          <h1 className="mt-1 text-3xl font-bold text-gray-900">Wishlist</h1>
        </div>
        {items.length > 0 && (
          <button
            type="button"
            onClick={() => dispatch(clearWishlist())}
            className="rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
          >
            Clear wishlist
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-12 text-center">
          <p className="mb-4 text-gray-500">Save books you want to read later.</p>
          <Link to="/search" className="rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800">
            Browse books
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {items.map((book) => (
            <article key={book._id} className="rounded-xl bg-white p-4 shadow-lg">
              <Link to={`/books/${book._id}`} className="block overflow-hidden rounded-lg">
                <img
                  src={getImgUrl(book.coverImage)}
                  alt={book.title}
                  className="h-64 w-full object-cover transition-transform hover:scale-105"
                />
              </Link>
              <div className="pt-4">
                <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-blue-600">{book.category}</p>
                <Link to={`/books/${book._id}`} className="text-lg font-bold text-gray-900 hover:text-blue-700">
                  {book.title}
                </Link>
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-bold text-gray-900">${book.newPrice}</span>
                  <button
                    type="button"
                    onClick={() => dispatch(toggleWishlist(book))}
                    className="text-sm font-semibold text-red-600 hover:text-red-700"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

export default WishlistPage;
