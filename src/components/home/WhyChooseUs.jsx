import { useEffect } from "react";

export default function WhyChooseUs() {

  useEffect(() => {
    const counters = document.querySelectorAll(".count");

    counters.forEach(counter => {
      const updateCount = () => {
        const target = +counter.dataset.target;
        const current = +counter.innerText;
        const increment = Math.ceil(target / 80);

        if (current < target) {
          counter.innerText = current + increment;
          setTimeout(updateCount, 20);
        } else {
          counter.innerText = target;
        }
      };
      updateCount();
    });
  }, []);

  return (
    <section className="why-choose">
      <div className="container">

        {/* Heading */}
        <div className="section-title">
          <div className="stars">
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star big"></i>
            <i className="fa-solid fa-star"></i>
          </div>

          <h2>Why Choose Us</h2>
          <span className="underline"></span>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Maecenas in pulvinar neque. Nulla finibus lobortis pulvinar.
          </p>
        </div>

        {/* 3 Columns */}
        <div className="features">
          <div className="feature-card">
            <i className="fa-solid fa-headphones icon"></i>
            <h4>Best service guarantee</h4>
            <p>Proin dapibus nisl ornare diam varius tempusProin dapibus nisl ornare diam varius tempusProin dapibus nisl ornare diam varius tempus.</p>
          </div>

          <div className="feature-card">
            <i className="fa-solid fa-gift icon"></i>
            <h4>Exclusive gifts</h4>
            <p>Proin dapibus nisl ornare diam varius tempusProin dapibus nisl ornare diam varius tempusProin dapibus nisl ornare diam varius tempusProin dapibus nisl ornare diam varius tempus.</p>
          </div>

          <div className="feature-card">
            <i className="fa-solid fa-credit-card icon"></i>
            <h4>Get more from your card</h4>
            <p>Proin dapibus nisl ornare diam varius tempusProin dapibus nisl ornare diam varius tempusProin dapibus nisl ornare diam varius tempusProin dapibus nisl ornare diam varius tempus.</p>
          </div>
        </div>

        {/* Counters */}
        <div className="counters">
          <div className="counter-box">
            <div>
              <h3 className="count" data-target="254">0</h3>
              <p>New Visitors Every Week</p>
            </div>
            <i className="fa-solid fa-users"></i>
          </div>

          <div className="counter-box">
            <div>
              <h3 className="count" data-target="12168">0</h3>
              <p>Happy Customers Every Year</p>
            </div>
            <i className="fa-solid fa-thumbs-up"></i>
          </div>

          <div className="counter-box">
            <div>
              <h3 className="count" data-target="172">0</h3>
              <p>New Bookings</p>
            </div>
            <i className="fa-solid fa-clock"></i>
          </div>

          <div className="counter-box">
            <div>
              <h3 className="count" data-target="732">0</h3>
              <p>Total Listings</p>
            </div>
            <i className="fa-solid fa-house"></i>
          </div>
        </div>

      </div>
    </section>
  );
}
