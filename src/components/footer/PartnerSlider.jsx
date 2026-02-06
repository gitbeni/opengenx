import { useState } from "react";

import envato from "/src/assets/part1.png";
import wordpress from "/src/assets/part2.png";
import wisa from "/src/assets/part3.png";
import maycal from "/src/assets/part4.png"
import supercard from "/src/assets/part5.png";
import digi from "/src/assets/part6.png";

const partners = [
  envato,
  wordpress,
  wisa,
  maycal,
  supercard,
  digi,
  envato,
  wordpress,
  wisa,
  maycal,
];

export default function PartnerSlider() {
  const [index, setIndex] = useState(0);

  const slideLeft = () => {
    setIndex((prev) => (prev === 0 ? partners.length - 4 : prev - 1));
  };

  const slideRight = () => {
    setIndex((prev) =>
      prev >= partners.length - 4 ? 0 : prev + 1
    );
  };

  return (
    <div className="col-12 col-md-9 position-relative partner-wrapper">

      <button className="slider-btn left" onClick={slideLeft}>
        <i className="fa-solid fa-angle-left"></i>
      </button>

      <div className="slider-window">
        <div
          className="slider-track"
          style={{ transform: `translateX(-${index * 25}%)` }}
        >
          {partners.map((img, i) => (
            <div className="partner-item" key={i}>
              <img src={img} alt="partner" />
            </div>
          ))}
        </div>
      </div>

      <button className="slider-btn right" onClick={slideRight}>
        <i className="fa-solid fa-angle-right"></i>
      </button>

    </div>
  );
}
