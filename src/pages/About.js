import React from "react";
import "./About.css";  // Aap styling ke liye alag file bana sakte hain

export default function About() {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <header className="about-hero">
        <h1>About Hamza Photoshop</h1>
        <p>Your Trusted Partner for Quality Prints & Editing Services</p>
      </header>

      {/* About Content */}
      <section className="about-content">
        <h2>Who We Are</h2>
        <p>
          At <b>Hamza Photoshop</b>, we are passionate about delivering the
          highest quality printing and editing services to help you preserve
          your precious moments and professional work.
        </p>
        <p>
          From premium photo prints to custom digital editing, and from
          stationery to quick photocopy & lamination services — our goal is to
          provide all your creative and office needs under one roof.
        </p>
        <p>
          Our team is dedicated to ensuring customer satisfaction with fast
          delivery, professional expertise, and personalized support.
        </p>
      </section>

      {/* Mission & Vision */}
      <section className="about-mission-vision">
        <div className="mission">
          <h3>🎯 Our Mission</h3>
          <p>
            To provide exceptional quality printing and editing services that
            bring your ideas to life.
          </p>
        </div>
        <div className="vision">
          <h3>🌟 Our Vision</h3>
          <p>
            To be the leading name in creative print and digital services, trusted by individuals and businesses alike.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© {new Date().getFullYear()} Hamza Photoshop. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
