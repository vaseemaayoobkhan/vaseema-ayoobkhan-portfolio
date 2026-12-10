import React from 'react';
import profile from "../../../assets/vaseema_profile_image.png";
import resume from '../../../assets/VASEEMA_AYOOBKHAN_KV_PF_RESUME.pdf'
import {
  FaLinkedin,
  FaGithub,
  FaDownload
} from "react-icons/fa";

export default function HeroSection() {
  return (
    <section className="hero-section" id="home">

      <div className="container">

        <div className="row align-items-center min-vh-100">

          {/* Left Side */}
          <div className="col-lg-6">
            <p className="hello-text">👋 Hello, I'm</p>
            <h1 className="hero-title">
              Vaseema <br />
              <span>Ayoobkhan KV</span>
            </h1>

            <h3 className="hero-subtitle">
              Software Developer | React Native | React | Full Stack Development
            </h3>
            <p className="hero-description">
              Software Developer with 3+ years of product-based experience building mobile applications and web interfaces using React Native, React, and JavaScript. Experienced in developing cross-platform applications, integrating REST APIs, implementing reusable UI components, and delivering business-focused software solutions. Currently expanding full-stack development skills with Python, Django, and PostgreSQL. </p>

            <div className="hero-buttons">
    <a
        href={resume}
        download="Vaseema_Ayoobkhan_Resume.pdf"
        className="btn resume-btn"
    >
        <FaDownload className="me-2" />
        Download Resume
    </a>

    <a
        href="#projects"
        className="btn resume-btn"
    >
        View Projects
    </a>
</div>
            <div className="social-icons">

              <a href="https://www.linkedin.com/in/vaseema-ayoobkhan-kv-80ba5a192/">
                <FaLinkedin />
              </a>

              <a href="https://github.com/vaseemaayoobkhan">
                <FaGithub />
              </a>

            </div>

          </div>

          {/* Right Side */}
          <div className="col-lg-6 d-flex justify-content-center">
    <div className="profile-ring">
        <div className="profile-container">
            <img
                src={profile}
                alt="profile"
                className="profile-image"
            />
        </div>
    </div>
</div>

        </div>

      </div>

    </section>
  )
}
