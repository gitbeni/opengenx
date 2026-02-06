function FooterBottom() {
  return (
    <div className="footer-bottom">
      <div className="container">
        <div className="row align-items-center">

          {/* Left */}
          <div className="col-12 col-md-6 text-center text-md-start">
            <p className="footer-copy">
              © opengenx 2019. All rights reserved.
            </p>
          </div>

          {/* Right */}
          <div className="col-12 col-md-6">
            <div className="footer-links d-flex justify-content-center justify-content-md-end align-items-center gap-4">
              <a href="#">Terms of use</a>
              <a href="#">Privacy Policy</a>
              <a href="#">Blog</a>

              <div className="footer-lang">
                <i className="fa-solid fa-earth-americas"></i>
                <span>Eng</span>
                <i className="fa-solid fa-caret-up"></i>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default FooterBottom;
