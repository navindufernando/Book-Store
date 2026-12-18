import { FaGlobe, FaShieldAlt, FaTruck } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const AboutPage = () => {
  return (
    <section className="py-12">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 rounded-3xl bg-gradient-to-r from-blue-700 to-blue-950 px-8 py-14 text-white shadow-xl">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-amber-300">About our bookstore</p>
          <h1 className="max-w-3xl text-4xl font-bold md:text-5xl">Stories worth finding, delivered with care.</h1>
          <p className="mt-5 max-w-2xl text-lg text-blue-100">
            Discover a curated collection of fiction, business, technology, and adventure books for every kind of reader.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <article className="rounded-2xl bg-white p-6 shadow-lg">
            <FaGlobe className="mb-4 text-2xl text-amber-500" />
            <h2 className="mb-2 text-xl font-bold text-gray-900">Curated selection</h2>
            <p className="text-gray-600">Fresh releases and reader favorites, organized for easy discovery.</p>
          </article>
          <article className="rounded-2xl bg-white p-6 shadow-lg">
            <FaShieldAlt className="mb-4 text-2xl text-amber-500" />
            <h2 className="mb-2 text-xl font-bold text-gray-900">Secure shopping</h2>
            <p className="text-gray-600">A focused checkout flow with clear pricing and account-protected orders.</p>
          </article>
          <article className="rounded-2xl bg-white p-6 shadow-lg">
            <FaTruck className="mb-4 text-2xl text-amber-500" />
            <h2 className="mb-2 text-xl font-bold text-gray-900">Simple delivery</h2>
            <p className="text-gray-600">Cash-on-delivery checkout with an easy order history view.</p>
          </article>
        </div>

        <div className="mt-12 text-center">
          <Link to="/search" className="rounded-lg bg-amber-400 px-6 py-3 font-bold text-gray-900 hover:bg-amber-500">
            Explore the collection
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AboutPage;
