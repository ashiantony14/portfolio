import React from "react";
import "./front.css";

const contacts = [
  { icon: "in", label: "Ashika", cls: "li" },
  { icon: "✉", label: "ashi@gmail.com", cls: "mail" },
  { icon: "📞", label: "+91 8489xxxxx ", cls: "phone" },
];

export default function Front() {
  return (
    <section className="front">
      {/* decorative blobs */}
      <svg className="blob blob-tr" viewBox="0 0 300 160" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0 H300 V120 C250 150 210 90 170 80 C120 68 90 40 0 0 Z" />
      </svg>
      <svg className="blob blob-bl" viewBox="0 0 400 140" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 40 C60 0 120 20 170 60 C230 110 320 110 400 140 H0 Z" />
      </svg>
      <svg className="blob blob-br" viewBox="0 0 160 80" preserveAspectRatio="none" aria-hidden="true">
        <path d="M160 0 C120 10 90 40 60 80 H160 Z" />
      </svg>

      {/* sparkles */}
      <span className="spark s1">✦</span>
      <span className="spark s2">✦</span>
      <span className="spark s3">✦</span>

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
        <h1 className="title">portfolio</h1>
        <span className="signature">Ashika</span>
        <span className="heart" aria-hidden="true">♡</span>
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