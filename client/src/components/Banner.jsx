import React from "react";
import '../CSS/Banner.css'; 

const Banner = () => {
  return (
    <section className="banner">
      <div className="banner-content">
        <h2>Want to Host an Event?</h2>
        <p>
          Create and manage your events easily from your dashboard. Reach
          thousands of attendees and grow your community.
        </p>

        <div className="banner-actions">
          <button className="btn primary">Get Started</button>
          <button className="btn secondary">Learn More</button>
        </div>
      </div>
    </section>
  );
};

export default Banner;
