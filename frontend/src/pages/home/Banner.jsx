import React from 'react';
import bannerImg from '../../assets/banner.png';

const Banner = () => {
  return (
    <div className="flex flex-col md:flex-row-reverse py-16 justify-between items-center gap-12 bg-gradient-to-r from-blue-50 to-amber-50">
      <div className="md:w-1/2 w-full flex items-center md:justify-end">
        <img
          src={bannerImg}
          alt="Banner"
          className="w-full max-w-md rounded-lg shadow-2xl transition-transform duration-300 hover:scale-105"
        />
      </div>
      <div className="md:w-1/2 w-full px-4">
        <h1 className="md:text-5xl text-3xl font-bold text-gray-800 mb-6 font-montserrat">
          New Releases This Week
        </h1>
        <p className="mb-8 text-gray-600 leading-relaxed text-lg font-nunito">
          Discover the latest and greatest books in our collection. From thrilling novels to insightful memoirs, there’s something for every reader to enjoy.
        </p>
        <button className="bg-amber-400 text-gray-900 px-8 py-3 rounded-lg font-semibold font-nunito hover:bg-amber-500 transition-all duration-200 transform hover:scale-105">
          Subscribe
        </button>
      </div>
    </div>
  );
};

export default Banner;