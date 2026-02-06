import React from "react";

function HeroBanner() {

  const scrollToFooter = () => {
    document.getElementById("footer").scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section className="hero-banner">
      <div className="hero-overlay"></div>

      <div className="container hero-content text-center">

        {/*  Stars */}
        <div className="stars">
          <i className="fa-solid fa-star"></i>
          <i className="fa-solid fa-star center-star"></i>
          <i className="fa-solid fa-star"></i>
        </div>

        {/* Heading */}
        <h1>EasyBook Hotel Booking System</h1>
        <span className="yellow-line"></span>

        {/* Paragraph */}
        <p>
          Let's start exploring the world together with EasyBook
        </p>

        {/* Search Box */}
        <div className="search-box">

          <div className="search-item">
            <i className="fa-solid fa-location-dot"></i>
            <input type="text" placeholder="Hotel, City..." />
          </div>

          <div className="search-item">
            <i className="fa-solid fa-calendar-days"></i>
            <input type="text" placeholder="01/02/2026 → 02/02/2026" />
          </div>

          <div className="search-item">
            <i className="fa-solid fa-user"></i>
            <select>
              <option>Persons</option>
              <option>1 Person</option>
              <option>2 Persons</option>
              <option>3+ Persons</option>
            </select>
          </div>

          <button className="search-btn">
            Search <i className="fa-solid fa-magnifying-glass"></i>
          </button>

        </div>

        
       

      </div>
      {/* Scroll Button */}
       <button className="scroll-btn" onClick={scrollToFooter}>
          <i className="fa-solid fa-angles-down jump-icon"></i>
        </button>
    </section>
  );
}

export default HeroBanner;
