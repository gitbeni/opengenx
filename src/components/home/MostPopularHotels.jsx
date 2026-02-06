import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const hotels = [
  {
    id: 1,
    title: "Web Design Event",
    img: "src/assets/car.jpg",
    price: "$50.00",
    sale: "Sale 70%",
    address: "Alibaba, 515 Amsterdam, NY",
  },
  {
    id: 2,
    title: "Apartment Design Event",
    img: "src/assets/apartment.jpg",
    price: "$50.00",
    sale: null,
    address: "75 Prince St, New York, NY",
  },
  {
    id: 3,
    title: "Web Design Event",
    img: "src/assets/car.jpg",
    price: "$50.00",
    sale: "Sale 70%",
    address: "Alibaba, 515 Amsterdam, NY",
  },
  {
    id: 4,
    title: "Apartment Design Event",
    img: "src/assets/apartment.jpg",
    price: "$50.00",
    sale: null,
    address: "75 Prince St, New York, NY",
  },
];

export default function MostPopularHotels() {
  return (
    <section className="mostpopular-section">
      <div className="container">
        <div className="row align-items-center">

          {/* LEFT CONTENT */}
          <div className="col-lg-4 mb-4 mb-lg-0">
            <h2 className="popular-title">Most Popular Hotels</h2>
            <p className="popular-desc">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Maecenas in pulvinar neque.
            </p>

            <button className="yellow-btn">
              View All Hotels <i className="fa-solid fa-arrow-right"></i>
            </button>
          </div>

          {/* RIGHT SLIDER */}
          <div className="col-lg-8">
            <Swiper
              modules={[Navigation, Autoplay]}
              slidesPerView={2}
              spaceBetween={20}
              navigation
              autoplay={{ delay: 3500 }}
              breakpoints={{
                0: { slidesPerView: 1 },
                768: { slidesPerView: 2 },
              }}
              className="popular-slider"
            >
              {hotels.map((item) => (
                <SwiperSlide key={item.id}>
                  <div className="hotel-box">

                    {/* IMAGE */}
                    <div className="hotel-img">
                      <img src={item.img} alt={item.title} />

                      <span className="avg-night">
                        Avg/Night {item.price}
                      </span>

                      {item.sale && (
                        <span className="sale-ribbon">{item.sale}</span>
                      )}

                      <div className="rating-box">
                    <span className="score">
                    <strong>No rating </strong>
                    0 comments
                    </span>
                    <span className="review-value">0.0</span>
                  </div>
                  {/* CONTENT */}
                    <div className="hotel-info">
                      <h5>{item.title}</h5>
                      <p className="location">
                        <i className="fa-solid fa-location-dot"></i>
                        {item.address}
                      </p>
                    </div>
                    </div>

                    

                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

        </div>
      </div>
    </section>
  );
}
