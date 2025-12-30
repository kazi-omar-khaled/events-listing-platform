import React from "react";
import "../CSS/HeroSection.css";

const HeroSection = () => {
  return (
    <section className="hero">
      <div className="hero__content">
        <span className="hero__badge">
          <i className="fa-solid fa-rocket"></i>&nbsp; 
          The #1 Platform for Local Experiences
        </span>

        <h1 className="hero__title">
          Discover Events <br />
          <span>Happening Near You</span>
        </h1>

        <p className="hero__subtitle">
          Find concerts, workshops, meetups, and more—anytime, anywhere.
          <br />
          Connect with your community and create unforgettable memories.
        </p>

        <div className="hero__search">
          <div className="search__input">
            {/* <span className="icon">
              <i className="fa-solid fa-magnifying-glass"></i>
            </span> */}
            
            <input
              type="text"
              placeholder="Search events, venues..."
            />
          </div>

          <div className="search__location">
            {/* <span className="icon">
              <i className="fa-solid fa-map-pin"></i>
            </span> */}
            <span>New York, NY</span>
            <span className="caret">
              <i className="fa-solid fa-sort-down"></i>
            </span>
          </div>

          <button className="search__button">Search</button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
