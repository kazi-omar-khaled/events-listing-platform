import React from "react";
import '../CSS/EventsByLocation.css'; 

const EventsByLocation = () => {
  return (
    <section className="location-section">
      {/* Header */}
      <div className="location-header">
        <h2>Events Near Popular Locations</h2>
        <p>
          Explore what's happening in the most vibrant cities around the world
        </p>
      </div>

      {/* Cards */}
      <div className="location-cards">
        {/* New York */}
        <div className="location-card ny">
          <div className="overlay"></div>

          <div className="location-info">
            <h3>New York</h3>
            <span>1,240 Events</span>
          </div>

          <div className="arrow-btn"><i class="fa-solid fa-right-long"></i></div>
        </div>

        {/* Sydney */}
        <div className="location-card sydney">
          <div className="overlay"></div>

          <div className="location-info">
            <h3>Sydney</h3>
            <span>850 Events</span>
          </div>

          <div className="arrow-btn"><i class="fa-solid fa-right-long"></i></div>
        </div>

        {/* London */}
        <div className="location-card london">
          <div className="overlay"></div>

          <div className="location-info">
            <h3>London</h3>
            <span>980 Events</span>
          </div>

          <div className="arrow-btn"><i class="fa-solid fa-right-long"></i></div>
        </div>
      </div>
    </section>
  );
};

export default EventsByLocation;
