import React from "react";
const news = [
  {
    id: 1,
    title: "In hac habitasse platea",
    img: "src/assets/footer-news1.jpg",
    desc:
      "Ut euismod ultricies sollicitudin. Curabitur sed dapibus nulla. Nulla eget lacus lectus. Mauris ac maximus neque Ut euismod ultricies sollicitudin. Curabitur sed dapibus nulla. Nulla eget lacus lectus. Mauris ac maximus neque.",
    author: "CTThemes",
    date: "June 7, 2019",
    views: "5358",
    category: "Adventure",
  },
  {
    id: 2,
    title: "Integer sagittis",
    img: "src/assets/footer-news2.jpg",
    desc:
      "Ut euismod ultricies sollicitudin. Curabitur sed dapibus nulla. Nulla eget lacus lectus. Mauris ac maximus neque Ut euismod ultricies sollicitudin. Curabitur sed dapibus nulla. Nulla eget lacus lectus. Mauris ac maximus neque.",
    author: "CTThemes",
    date: "May 25, 2019",
    views: "3462",
    category: "Interviews",
  },
  {
    id: 3,
    title: "Tortor tempor in porta",
    img: "src/assets/footer-news3.jpg",
    desc:
      "Ut euismod ultricies sollicitudin. Curabitur sed dapibus nulla. Nulla eget lacus lectus. Mauris ac maximus neque Ut euismod ultricies sollicitudin. Curabitur sed dapibus nulla. Nulla eget lacus lectus. Mauris ac maximus neque.",
    author: "CTThemes",
    date: "May 16, 2019",
    views: "4841",
    category: "Lifestyle",
  },
];

export default function NewsSection() {
  return (
    <section className="news-section">
      <div className="container">
        {/* Heading */}
        <div className="section-title">
          <div className="stars">
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star big"></i>
            <i className="fa-solid fa-star"></i>
          </div>

          <h2>Testimonials</h2>
          <span className="underline"></span>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Maecenas in pulvinar neque. Nulla finibus lobortis pulvinar.
          </p>
        </div>
        <div className="news-grid">
          {news.map((item) => (
            <div className="news-card" key={item.id}>
              {/* IMAGE */}
              <img src={item.img} alt="" className="news-img" />

              {/* TITLE ROW */}
              <div className="title-row">
                <h4>{item.title}</h4>
                <i className="fa-solid fa-chevron-down"></i>
              </div>

               <div className="dotted"></div>

              {/* DESCRIPTION */}
              <p className="desc">{item.desc}</p>

              {/* AUTHOR */}
              <div className="author-row">
                <img src="src/assets/author.jpeg" alt="" />
                <span>
                  By, <b>{item.author}</b>
                </span>
              </div>

              <div className="dotted"></div>

              {/* META */}
              <div className="meta">
                <span>
                  <i className="fa-regular fa-calendar"></i>
                  {item.date}
                </span>
                <span>
                  <i className="fa-regular fa-eye"></i>
                  {item.views}
                </span>
                <span>
                  <i className="fa-solid fa-tag"></i>
                  {item.category}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* BUTTON */}
        
        <div className="text-center allnews-btn">
            <button className="explore-btn">Read All News<span className="arrow"><i className="fa-solid fa-arrow-right"></i></span></button>
          
        </div>
      </div>
    </section>
  );
}
