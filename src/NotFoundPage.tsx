import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import "./HomePage.css";

export default function NotFoundPage() {
  useEffect(() => {
    const previous = document.title;
    document.title = "Page not found | Kushani Sasiprabha";
    return () => {
      document.title = previous;
    };
  }, []);
  return (
    <main className="home home-missing">
      <h1>Page not found</h1>
      <p>The link may be old, or the address may have a typo.</p>
      <Link to="/" className="home-button">
        Go to the home page
      </Link>
    </main>
  );
}
