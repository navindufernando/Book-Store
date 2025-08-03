import React from 'react';
import Banner from './Banner';
import TopSellers from './TopSellers';
import Recommened from './Recommened';
import News from './News';
import Footer from '../../components/Footer';

const Home = () => {
  return (
    <div className="bg-gradient-to-br from-blue-100 to-amber-100">
      <Banner />
      <div className="max-w-screen-2xl mx-auto px-4">
        <TopSellers />
        <Recommened />
        <News />
      </div>
      <Footer />
    </div>
  );
};

export default Home;