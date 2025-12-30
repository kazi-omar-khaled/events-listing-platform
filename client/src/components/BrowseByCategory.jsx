import React from "react";
import '../CSS/BrowseByCategory.css'; 

const categories = [
  { name: "Music", events: "240+ Events", color: "purple", icon: <i class="fa-solid fa-music"></i> },
  { name: "Tech", events: "120+ Events", color: "blue", icon: <i class="fa-solid fa-computer-mouse"></i> },
  { name: "Sports", events: "85+ Events", color: "orange", icon: <i class="fa-solid fa-bowling-ball"></i> },
  { name: "Education", events: "50+ Events", color: "green", icon: <i class="fa-solid fa-graduation-cap"></i> },
  { name: "Art", events: "90+ Events", color: "pink", icon: <i class="fa-solid fa-paintbrush"></i> },
  { name: "Business", events: "110+ Events", color: "indigo", icon: <i class="fa-solid fa-briefcase"></i> },
];

const BrowseByCategory = () => {
  return (
    <section className="category">
      <div className="category__header">
        <div>
          <h2>Browse by Category</h2>
          <p>Find the perfect event for your interests</p>
        </div>

        <a href="/" className="view-all">
          View all categories <i class="fa-solid fa-right-long"></i>
        </a>
      </div>

      <div className="category__grid">
        {categories.map((cat) => (
          <div key={cat.name} className="category__card">
            <div className={`icon icon--${cat.color}`}>{cat.icon}</div>
            <h4>{cat.name}</h4>
            <span>{cat.events}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BrowseByCategory;
