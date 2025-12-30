import React from 'react';
import Header from '../components/Header.jsx';
import HeroSection from '../components/HeroSection.jsx';
import BrowseByCategory from '../components/BrowseByCategory.jsx'; 
import Events from '../components/Events.jsx'; 
import EventsByLocation from '../components/EventsByLocation.jsx'; 
import Banner from '../components/Banner.jsx'; 
import Footer from '../components/Footer.jsx'; 

const HomePage = () => {
  return (
    <div>
      <Header />
      <HeroSection />
      <BrowseByCategory />
      <Events />
      <EventsByLocation />
      <Banner />
      <Footer />
      
    </div>
  );
};

export default HomePage;
