import React from "react"; 

const destinations = [
  {
    id: 1,
    city: "Rome",
    hotels: "1 Hotel",
    desc: "Constant care and attention to the patients makes good record",
    img: "../../assets/Rome.jpg",
    big: true,
  },
  {
    id: 2,
    city: "Paris",
    hotels: "1 Hotel",
    desc: "Constant care and attention to the patients makes good record",
    img: "../../assets/Paris.jpg",
  },
  {
    id: 3,
    city: "Dubai",
    hotels: "1 Hotel",
    desc: "Constant care and attention to the patients makes good record",
    img: "../../assets/Dubai.jpg",
  },
  {
    id: 4,
    city: "New York",
    hotels: "14 Hotels",
    desc: "Constant care and attention to the patients makes good record",
    img: "../../assets/NewYork.jpg",
  },
  {
    id: 5,
    city: "London",
    hotels: "2 Hotels",
    desc: "Constant care and attention to the patients makes good record",
    img: "../../assets/London.jpg",
  },
];

function PopularDestination() {
  return (
    <section className="popular-section container-fluid py-5">
      
      {/* Stars */}
      <div className="stars text-center">
        <i className="fa-solid fa-star small"></i>
        <i className="fa-solid fa-star big"></i>
        <i className="fa-solid fa-star small"></i>
      </div>

      {/* Heading */}
      <h2 className="title text-center">Popular Destination</h2>
      <div className="title-underline"></div>
      <p className="subtitle text-center">
        Explore some of the best tips from around the city from our partners and friends.
      </p>

      {/* Grid */}
      <div className="row g-4 mt-4 popular-img">
        {destinations.map((item, index) => (
          <div
            key={item.id}
            className={`col-lg-${
                index === 1 ? "8" : "4"
            } col-md-6`}
            >
            <div className="destination-card">
              <img src={item.img} alt={item.city} />

              <span className="hotel-badge">{item.hotels}</span>

              <div className="overlay">
                <h4>{item.city}</h4>
                <p>{item.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Button */}
      <div className="text-center mt-5">
        <button className="explore-btn">
          Explore All Cities
          <span className="arrow">
            <i className="fa-solid fa-arrow-right"></i>
          </span>
        </button>
      </div>
    </section>
  );
}

export default PopularDestination;
