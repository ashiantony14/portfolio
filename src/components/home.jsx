import React from "react";
import Navbar from "./navbar.jsx";
import "./home.css";

export default function Home() {
  return (
    <>
    <section className="home" id="home">
      <Navbar />

      
        <svg className="h-bg" viewBox="0 0 1000 560" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 440 C80 410 170 440 240 480 C300 515 370 505 420 560 H0 Z" fill="#9dbdf4" />
          <path d="M0 500 C90 480 170 495 230 520 C280 540 330 535 360 560 H0 Z" fill="#3b68c8" />
          <path d="M1000 0 H830 C870 40 940 50 1000 110 Z" fill="#2c57b2" />
          <path d="M1000 470 C950 480 910 520 890 560 H1000 Z" fill="#8fb2f0" />
        </svg>

        <span className="h-spark h1">✦</span>
        <span className="h-spark h2">✦</span>

        <div className="h-inner">
          <div className="h-text">
            <h2 className="h-title">Hi, I'm Ashika</h2>
            <i className="h-line" />

            <p className="h-para">
              A Computer Science and Engineering student at St. Xavier's
              Catholic College of Engineering. I enjoy turning ideas into
              clean, working projects and I'm always learning something new.
            </p>

            <p className="h-tag">Let's create something amazing!</p>
          </div>

          <div className="h-photo-wrap">
            <div className="h-photo">
              {/* put your photo at public/profile.jpg */}
              <img
                src="/profile.jpg"
                alt="Ashika"
                onError={(e) => (e.currentTarget.style.display = "none")}
              />
              <span className="h-initial" aria-hidden="true">A</span>
            </div>
            <svg className="h-heart" viewBox="0 0 24 24" fill="none" stroke="#0f2b66" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />
            </svg>
          </div>
        </div>
      </section>
    </>
  );
}