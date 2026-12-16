import React from "react";
import "./SiteFooter.css";

export const EMAIL = "kushani2000@gmail.com";
export const RESUME = "/Kushani-Sasiprabha-Resume.pdf";

export const LINKS = [
  ["LinkedIn", "https://www.linkedin.com/in/kushani-sasiprabha-a318ba203"],
  ["Dribbble", "https://dribbble.com/Kushani_Devendra"],
  ["GitHub", "https://github.com/Kushani-Devendra"],
];

// Contact details at the end of the home page and every project page.
export function SiteFooter() {
  return (
    <footer id="contact" className="site-footer">
      <div>
        <div>
          <h2 className="site-footer-title">Have something in mind?</h2>
          <a href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
        </div>
        <ul>
          {LINKS.map(([label, href]) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noreferrer">
                {label}
              </a>
            </li>
          ))}
          <li>
            <a href={RESUME} target="_blank" rel="noreferrer">
              Resume
            </a>
          </li>
        </ul>
        <p>
          <span>© {new Date().getFullYear()} Kushani Sasiprabha. All rights reserved.</span>
          <span>Designed by Kushani Sasiprabha</span>
        </p>
      </div>
    </footer>
  );
}
