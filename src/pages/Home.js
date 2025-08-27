import React from "react";
import "./Home.css";

export default function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <header className="hero">
        <h1>Hamza Photoshop</h1>
        <p>Your One-Stop Shop for Stunning Prints & Editing ✨</p>
        <button
          className="btn-primary"
          onClick={() => (window.location.href = "/shop")}
        >
          Explore Products
        </button>
      </header>

      {/* Features / Services Section */}
      <section className="features">
        <div className="feature-card">
          <h3>🖼 High-Quality Prints</h3>
          <p>Best quality printing for your photos & designs.</p>
        </div>

        <div className="feature-card">
          <h3>🎨 Custom Editing</h3>
          <p>Professional photo retouching and enhancements.</p>
        </div>

        <div className="feature-card">
          <h3>🚚 Fast Delivery</h3>
          <p>Get your prints delivered at your doorstep.</p>
        </div>

        <div className="feature-card">
          <h3>📚 Stationery & Office Supplies</h3>
          <p>All stationery items available under one roof.</p>
        </div>

        <div className="feature-card">
          <h3>🖨️ Photocopy & Lamination</h3>
          <p>Quick document photocopy, color printing & lamination services.</p>
        </div>

        <div className="feature-card">
          <h3>💻 Digital Services</h3>
          <p>Online form filling, scanning & other digital solutions.</p>
        </div>
      </section>

      {/* About */}
      <section className="about">
        <h2>About Us</h2>
        <p>
          At <b>Hamza Photoshop</b>, we specialize in premium printing,
          editing, stationery and designing services. Whether it's wedding
          albums, professional shoots, or custom frames – we’ve got you
          covered!
        </p>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© {new Date().getFullYear()} Hamza Photoshop. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
