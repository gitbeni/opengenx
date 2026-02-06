import React from "react";

function Subscribe() {
  return (
    <section className="subscribe-section">
      <div className="container">
        <div className="row align-items-center">

          {/* LEFT CONTENT */}
          <div className="col-lg-6 col-md-12 mb-4 mb-lg-0">
            <div className="subscribe-text">
              <h2>Subscribe</h2>
              <p>
                Want to be notified when we launch a new template or an update.
                Just sign up and we will send you a notification by email.
              </p>
            </div>
          </div>

          {/* RIGHT FORM */}
          <div className="col-lg-6 col-md-12">
            <div className="subscribe-form">
              <input
                type="email"
                placeholder="Your Email"
              />
              <button>
                <i className="fa-solid fa-paper-plane"></i> Submit
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Subscribe;