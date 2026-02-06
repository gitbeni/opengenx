import React from 'react'
import Subscribe from './Subscribe'
import news1 from '/src/assets/footer-news1.jpg';
import news2 from '/src/assets/footer-news2.jpg';
import news3 from '/src/assets/footer-news3.jpg'; 
import PartnerSlider from './PartnerSlider';
import FooterBottom from './FooterBottom';

function Footer() {
  return (
    <div>
      <Subscribe />
       <footer id="footer" className="footer-section text-light">
      <div className="container py-5">

        {/* Top partners */}
        <div className="row align-items-center text-center my-1">
          <div className="col-12 col-md-3 mb-3 mb-md-0">
            <h6 className="text-uppercase fw-bold">Our Partners</h6>
          </div>

          <PartnerSlider />
        </div>

        <hr className="footer-line" />

        {/* Main footer content */}
        <div className="row mt-5 gy-4 about-footer">

          {/* About us */}
          <div className="col-12 col-md-4">
            <h6 className="fw-bold mb-3">ABOUT US</h6>
            <p className="small">
              In ut odio libero, at vulputate urna. Nulla tristique mi a massa convallis cursus. Nulla eu mi magna. Etiam suscipit commodo gravida. Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam. 
            </p>

            <ul className="list-unstyled small footer-contact">
              <li>
                <span>
                <i className="fa-regular fa-envelope me-2"></i>
                Mail :
                </span>
                yourmail@domain.com
              </li>
              <li>
                <span>
                <i className="fa-solid fa-location-dot me-2"></i>
                  Address :
                </span>
                USA 27TH Brooklyn NY
              </li>
              <li>
                <span>
                <i className="fa-solid fa-phone me-2"></i>
                Phone :
                </span>
                +7(111)123456789
              </li>
            </ul>

            <div className="d-flex gap-2 mt-3 footer-social">
              <span>Find us : </span>
              <i className="fa-brands fa-facebook-f social-icon"></i>
              <i className="fa-brands fa-twitter social-icon"></i>
              <i className="fa-brands fa-instagram social-icon"></i>
              <i className="fa-brands fa-vk social-icon"></i>
            </div>
          </div>

          {/* Last news */}
          <div className="col-12 col-md-4">
            <h6 className="fw-bold mb-3">OUR LAST NEWS</h6>

            {[1, 2, 3].map((item) => (
              <div key={item} className="d-flex mb-3 gap-3">
                <img
                  src={item === 1 ? news1 : item === 2 ? news2 : news3}
                  alt="news"
                  className="footer-news rounded"
                />
                <div className='news-right'>
                  <p className="mb-1 small fw-semibold">
                    Integer sagittis
                  </p>
                  <span className="small">
                    <i className="fa-regular fa-calendar me-1"></i>
                    25 May 2019
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Tweets */}
          <div className="col-12 col-md-4">
            <h6 className="fw-bold mb-3">OUR TWEETS</h6>
            <button className="btn btn-dark btn-sm mb-3 btn-twt">
              <i class="fa-brands fa-x-twitter"></i> Follow @opengenx
            </button>
            <p className="small text-dark">Tweets by opengenx</p>
          </div>

       

        {/* Bottom CTA */}
        <div className="footer-cta container">
        <div className="row align-items-center gy-3">

          <div className="col-12 col-md-4 text-center text-md-start">
            <button className="btn get-touch-btn">
              Get in Touch <i className="fa-regular fa-envelope"></i>
            </button>
          </div>
          

           {/* Customer Support – background box */}
           <div className="col-12 col-md-8 footer-customer-support">
           <div className="row">
            <div className="col-12 col-md-7 text-md-start">
              <div className="support-bg">
                <i class="fa-solid fa-user-gear"></i>
                <span className="support-text">Customer support :</span>
                <h4 className="support-number">+1 (901) 230088</h4>
              </div>
            </div>

            {/* Call Now – background box */}
            <div className="col-12 col-md-5 align-items-center text-center d-flex text-md-end  justify-content-end">
              <div className="call-bg">
                <button className="btn call-now-btn">
                  Call Now <i className="fa-solid fa-phone"></i>
                </button>
              </div>
            </div>
            </div>
            </div>
            </div>
        </div>
      

      </div>
      </div>
    </footer>
    <FooterBottom />
    </div>
  )
}

export default Footer