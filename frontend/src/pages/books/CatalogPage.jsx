import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import BookCard from './BookCard';

const CatalogPage = () => {
  const [searchParams] = useSearchParams();
  const query = (searchParams.get('q') || '').trim();
  const [books, setBooks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('featured');

  useEffect(() => {
    fetch('/data/books.json')
      .then((response) => {
        if (!response.ok) throw new Error('Could not load books');
        return response.json();
      })
      .then(setBooks)
      .catch((error) => console.error(error))
      .finally(() => setIsLoading(false));
  }, []);

  const categories = ['all', ...new Set(books.map((book) => book.category).filter(Boolean))];
  const results = books
    .filter((book) => {
      const matchesQuery = !query || `${book.title} ${book.description} ${book.category}`
        .toLowerCase()
        .includes(query.toLowerCase());
      const matchesCategory = category === 'all' || book.category === category;
      return matchesQuery && matchesCategory;
    })
    .sort((a, b) => {
      if (sort === 'price-low') return a.newPrice - b.newPrice;
      if (sort === 'price-high') return b.newPrice - a.newPrice;
      if (sort === 'title') return a.title.localeCompare(b.title);
      return Number(b.trending) - Number(a.trending);
    });

  if (isLoading) return <div className="py-20 text-center text-gray-500">Loading books...</div>;

  return (
    <section className="py-8">
      <h1 className="mb-2 text-3xl font-bold text-gray-900">
        {query ? `Results for "${query}"` : 'Explore all books'}
      </h1>
      <p className="mb-8 text-gray-500">{results.length} {results.length === 1 ? 'book' : 'books'} found</p>
      <div className="mb-8 flex flex-wrap gap-3">
        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          className="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm"
          aria-label="Filter by category"
        >
          {categories.map((item) => (
            <option key={item} value={item}>{item === 'all' ? 'All categories' : item}</option>
          ))}
        </select>
        <select
          value={sort}
          onChange={(event) => setSort(event.target.value)}
          className="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm"
          aria-label="Sort books"
        >
          <option value="featured">Featured</option>
          <option value="price-low">Price: low to high</option>
          <option value="price-high">Price: high to low</option>
          <option value="title">Title: A to Z</option>
        </select>
      </div>
      {results.length ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {results.map((book) => <BookCard key={book._id} book={book} />)}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center text-gray-500">
          Try a different title, author, or category.
        </div>
      )}
    </section>
  );
};

export default CatalogPage;
