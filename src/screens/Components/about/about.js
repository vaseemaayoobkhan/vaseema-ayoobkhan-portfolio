import { FaDownload } from "react-icons/fa";

function About() {
  return (
    <section className="about-section" id="about">
      <div className="container">

        <div className="row align-items-center">

          {/* Left Side */}
          <div className="col-lg-6">

            <p className="section-tag">ABOUT ME</p>

            <h2 className="section-title">
              A Little Bit <br />
              About Me
            </h2>

            <p className="about-text">
              I'm a Software Developer with 3+ years of product-based experience building mobile applications and 
              web solutions using React Native, React, and JavaScript.
            </p>

            <p className="about-text">
              I began my professional journey at Infinite Open Source Solutions LLP (iOSS), 
              where I worked on product-based software development, contributing to mobile applications for Android 
              and iOS, reusable UI components, API integrations, and business-focused features.

            </p>

            <p className="about-text">
              Since 2025, I've been working independently on freelance projects, contributing to React Native mobile 
              and Android TV applications. I'm also expanding my full-stack development skills through hands-on learning 
              and an ongoing team CRM project.

            </p>

            <p className="about-text">
              I'm passionate about building practical software solutions, learning new technologies, 
              and collaborating with teams. I'm currently open to opportunities where I can contribute 
              my development experience and continue growing as a software professional.

            </p>

          </div>

          {/* Right Side */}

          <div className="col-lg-6">

            <div className="timeline">

              <div className="timeline-item">
                <span className="dot"></span>
                <div>
                  <h5>2020</h5>
                  <h4>Started My Professional Journey</h4>
                  <p>Joined Infinite Open Source Solutions LLP (iOSS) as a Software Developer, working with JavaScript, 
                    React, and React Native.
                  </p>
                </div>
              </div>

              <div className="timeline-item">
                <span className="dot"></span>
                <div>
                  <h5>2021–2023</h5>
                  <h4>Built Product-Based Applications</h4>
                  <p>
Contributed to mobile application development for Android and iOS, 
reusable components, API integrations, and product enhancements.
                  </p>
                </div>
              </div>

              <div className="timeline-item">
                <span className="dot"></span>
                <div>
                  <h5>2024</h5>
                  <h4>Freelance Developer</h4>
                  <p>
                    Started freelancing and building mobile apps & android TV applications for clients.
                  </p>
                </div>
              </div>

              <div className="timeline-item">
                <span className="dot"></span>
                <div>
                  <h5>Now</h5>
                  <h4>Growing Towards Full-Stack Development</h4>
                  <p>
                    Building full-stack development skills through React, Next.js, Python, Django, and PostgreSQL, while exploring new opportunities in software development.
                  </p>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;