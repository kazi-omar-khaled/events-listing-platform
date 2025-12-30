import React from "react";
import '../CSS/Events.css'; 

const Events = () => {
  return (
    <section className="events-section">
      {/* Header */}
      <div className="events-header">
        <div>
          <h2>Upcoming Events</h2>
          <p>Don't miss out on these popular events</p>
        </div>

        <div className="nav-buttons">
          <button><i class="fa-solid fa-angle-left"></i></button>
          <button><i class="fa-solid fa-angle-right"></i></button>
        </div>
      </div>

      {/* Cards */}
      <div className="events-list">
        {/* Card 1 */}
        <div className="event-card">
          <div className="image music">
            <span className="badge music">Music</span>
            <span className="bookmark"><i class="fa-solid fa-star"></i></span>
          </div>

          <div className="card-body">
            <span className="date">12 Oct · 7:00 PM</span>
            <h3>Neon Nights: Electronic Music Festival 2023</h3>
            <span className="location">Brooklyn Mirage, New York</span>

            <div className="card-footer">
              <span className="price">$45.00</span>
              <span className="interest">2.4k interested</span>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="event-card">
          <div className="image workshop">
            <span className="badge workshop">Workshop</span>
            <span className="bookmark"><i class="fa-solid fa-star"></i></span>
          </div>

          <div className="card-body">
            <span className="date">15 Oct · 10:00 AM</span>
            <h3>Creative Design Thinking Workshop</h3>
            <span className="location">Tech Hub, San Francisco</span>

            <div className="card-footer">
              <span className="price free">Free</span>
              <span className="interest">156 interested</span>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="event-card">
          <div className="image tech">
            <span className="badge tech">Tech</span>
            <span className="bookmark"><i class="fa-solid fa-star"></i></span>
          </div>

          <div className="card-body">
            <span className="date">20 Oct · 9:00 AM</span>
            <h3>Global Tech Summit 2023: AI Revolution</h3>
            <span className="location">Convention Center, Austin</span>

            <div className="card-footer">
              <span className="price">$120.00</span>
              <span className="interest">5.2k interested</span>
            </div>
          </div>
        </div>

        {/* Skeleton Card */}
        <div className="event-card">
          <div className="image tech">
            <span className="badge tech">Tech</span>
            <span className="bookmark"><i class="fa-solid fa-star"></i></span>
          </div>

          <div className="card-body">
            <span className="date">20 Oct · 9:00 AM</span>
            <h3>Global Tech Summit 2023: AI Revolution</h3>
            <span className="location">Convention Center, Austin</span>

            <div className="card-footer">
              <span className="price">$120.00</span>
              <span className="interest">5.2k interested</span>
            </div>
          </div>
        </div>
      </div>

      <button className="view-all-btn">View All Events</button>
    </section>
  );
};

export default Events;
