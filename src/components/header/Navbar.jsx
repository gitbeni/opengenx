import React from 'react'
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <div> 
      
           
              <ul className="nav gap-3 d-flex align-items-center">
                <li className="nav-item home-btn">
                  <Link className="nav-link text-dark fw-bold" to="/"><i class="fa-regular fa-house"></i></Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link text-dark fw-bold" to="/">Home</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link text-dark fw-bold" to="/listings">Listings</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link text-dark fw-bold" to="/about">About</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link text-dark fw-bold" to="/contact">Contact</Link>
                </li>
              </ul>
            </div>
  )
}

export default Navbar