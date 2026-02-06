import React from 'react'
import { Link } from "react-router-dom";
import HeaderTopRight from './HeaderTopRigh';
import logo from '/src/assets/logo.png';
import Navbar from './Navbar';

function Header() {
  return (
    <header className="header fixed-top shadow">
      <div className="border-btm d-flex justify-content-center align-items-center">
        <div className="container d-flex justify-content-between align-items-center">
          
          
          <Link to="/" className="text-decoration-none">
            <img src={logo}alt="Logo" height="35" />
          </Link>

          
          
          <div className="d-flex align-items-center gap-3">
            <HeaderTopRight />
            

            <Link to="/signup" className="text-light text-decoration-none fw-500 signup">
             <i class="fa-solid fa-arrow-right-to-bracket"></i>
              Sign In
            </Link>
            <Link to="/login" className="btn btn-primary px-3 fw-bold login">
               Add Listing <i class="fa-solid fa-plus"></i>
            </Link>
          </div>
        </div>
      </div>
      <div className="shadow-sm">
        <div className="container">
          <div className="row align-items-center">
            
            {/* Nav Menu */}
           <div className="col-md-7"><Navbar /></div>
           

            {/* Search Bar */}
            <div className="col-md-5">
                <div className="menu-icons">
            <span className="bag-icons"><i className="fa-solid fa-bag-shopping"></i><span className="cart-count">0</span></span>
            <span className="heart-icons"><span className="wl_counter">0</span><i className="fa-regular fa-heart"></i></span>

            <span className="srch-icons"><span>Search</span><i className="fa-solid fa-magnifying-glass"></i></span>
          </div>
              
            </div>

          </div>
        </div>
      </div>
    </header>
  )
}

export default Header