import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const hotels = [
  {
    id: 1,
    title: "Fastest Car",
    img: "src/assets/holiday.jpg",
    sale: "Sale 10%",
    featured: false,
    price: "$100",
    address: "75 Prince St, New York, NY 10012, USA",
  },
  {
    id: 2,
    title: "Park Central",
    img: "src/assets/deals.jpg",
    sale: "Sale 15%",
    featured: true,
    price: "$120",
    address: "34 Montgomery St, New York, NY 10002, USA",
  },
  {
    id: 3,
    title: "Park Central",
    img: "src/assets/car.jpg",
    sale: "Sale 70%",
    featured: true,
    price: "$120",
    address: "34 Montgomery St, New York, NY 10002, USA",
  },
  {
    id: 4,
    title: "Fastest Car",
    img: "src/assets/apartment.jpg",
    sale: "Sale 10%",
    featured: false,
    price: "$100",
    address: "75 Prince St, New York, NY 10012, USA",
  },
  {
    id: 5,
    title: "Fastest Car",
    img: "src/assets/holiday.jpg",
    sale: "Sale 10%",
    featured: false,
    price: "$100",
    address: "75 Prince St, New York, NY 10012, USA",
  },
  {
    id: 6,
    title: "Park Central",
    img: "src/assets/deals.jpg",
    sale: "Sale 15%",
    featured: true,
    price: "$120",
    address: "34 Montgomery St, New York, NY 10002, USA",
  },
  {
    id: 7,
    title: "Park Central",
    img: "src/assets/car.jpg",
    sale: "Sale 20%",
    featured: true,
    price: "$120",
    address: "34 Montgomery St, New York, NY 10002, USA",
  },
  {
    id: 8,
    title: "Fastest Car",
    img: "src/assets/apartment.jpg",
    sale: "Sale 10%",
    featured: false,
    price: "$100",
    address: "75 Prince St, New York, NY 10012, USA",
  },
  
];

export default function RecentlyAdded() {
  return (
    <section className="recent-section py-5">
      <div className="container-fuild px-5">

        {/* Heading */}
        <div className="text-center mb-5">
          <div className="stars">
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star active"></i>
            <i className="fa-solid fa-star"></i>
          </div>
          <h2 className="section-title">Recently Added Hotels</h2>
          <span className="title-line"></span>
          <p className="section-desc">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Maecenas in pulvinar neque.
          </p>
        </div>

        {/* Slider */}
        <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            slidesPerView={4}
            spaceBetween={30}
            loop={true}
            autoplay={{
                delay: 3000,
                disableOnInteraction: false,
            }}
            navigation={true}
            pagination={{ clickable: true }}
            breakpoints={{
                0: { slidesPerView: 1 },
                768: { slidesPerView: 2 },
                992: { slidesPerView: 4 },
            }}
            className="hotel-slider"
            >
          {hotels.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="hotel-card">

                {/* Image */}
                <div className="hotel-img">
                  <img src={item.img} alt="" />

                 <div className="card-img-wrapper">

                    {item.sale && (
                        <span className="ribbon ribbon-blue">
                        {item.sale}
                        </span>
                    )}

                    {item.featured && (
                        <span className="ribbon ribbon-red">
                        Featured
                        </span>
                    )}
                    </div>


                  <div className="rating-box">
                    <span className="score">
                    <strong>No rating </strong>
                    0 comments
                    </span>
                    <span className="review-value">0.0</span>
                  </div>
                </div>

                {/* Content */}
                <div className="hotel-body">
                  <h5>{item.title}</h5>

                  <p className="location">
                    <i className="fa-solid fa-location-dot"></i>
                    {item.address}
                  </p>

                  <div className="dotted"></div>

                  <p className="about">
                    About Hotel Ut euismod ultricies sollicitudin...
                  </p>

                  <div className="icons">
                    <i className="fa-solid fa-wifi"></i>
                    <i className="fa-solid fa-car"></i>
                    <i className="fa-solid fa-bell"></i>
                    <i className="fa-solid fa-tv"></i>
                    <i className="fa-solid fa-dumbbell"></i>
                  </div>

                  <div className="dotted"></div>

                  <div className="price-row">
                    <span className="price">AVG/NIGHT <span className="price-color">{item.price}</span></span>
                    <div className="actions">
                      <i className="fa-regular fa-heart"></i>
                      <i className="fa-solid fa-arrow-right-arrow-left"></i>
                      <i className="fa-solid fa-location-dot"></i>
                    </div>
                  </div>
                </div>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </section>
  );
}
