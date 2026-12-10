import React from "react";
import "./front.css";
import bg from "../assets/background.png"; // put your background image in the same folder, named bg.jpg

const contacts = [
  { icon: "in", label: "Ashika", cls: "li" },
  { icon: "✉", label: "ashi@gmail.com", cls: "mail" },
  { icon: "📞", label: "+91 8489xxxxx", cls: "phone" },
];
export default function Front() {
  return (
    <section className="hero" style={{ backgroundImage: `url(${bg})` }}>
      <header className="front-top">
        <div className="role">
          <span>Student</span>
          <i className="role-line" />
        </div>
        <a className="year" href="#home">
          Portfolio <span aria-hidden="true">→</span>
        </a>
      </header>

      <div className="title-wrap">
        <h1 className="title">Portfolio</h1>
        
        
      </div>

      <ul className="contacts">
        {contacts.map((c) => (
          <li key={c.label} className={c.cls}>
            <span className="c-icon">{c.icon}</span>
            <span className="c-label">{c.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}