import React from "react";
export default function AppPromo() {
  return (
    <section className="app-promo">
      <div className="container">
        <div className="row align-items-center">

          {/* LEFT CONTENT */}
          <div className="col-lg-6 col-md-12 content">
            <h2>Our App Available Now</h2>
            <p>
              In ut odio libero, at vulputate urna. Nulla tristique mi a massa convallis cursus. Nulla eu mi magna. Etiam suscipit commodo gravida. Lorem ipsum dolor sit amet, conse ctetuer adipiscing elit, sed diam nonu mmy nibh euismod tincidunt ut laoreet dolore magna aliquam erat.
            </p>

            <div className="btn-group">
              <button className="store-btn">
                <i className="fa-brands fa-apple"></i>
                Download for iPhone
              </button>

              <button className="store-btn">
                <i className="fa-brands fa-android"></i>
                Download for Android
              </button>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="col-lg-6 col-md-12 image-area">
            <div className="phone-wrapper">

              {/* EasyBook Floating Button */}
              <div className="easybook-badge">
                <span>EASY</span>BOOK
              </div>

              <img
                src="src/assets/right-mobile.png"
                alt="mobile"
                className="phone-img"
              />

              {/* Book Now */}
              <button className="book-now">Booking now</button>

             

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
