import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaLinkedin,
  FaPaperPlane,
  FaHandshake
} from "react-icons/fa";

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="container">

        <p className="section-subtitle text-center text-white">
          GET IN TOUCH
        </p>
        <div className="row g-5">
          <div>
            <div className="contact-info">
              <div className="contact-item">
                <FaEnvelope className="contact-icon" />
                <div>
                  <h6>Email</h6>
                  <p>vaseemaayoobkhan@gmail.com</p>
                </div>
              </div>

              <div className="contact-item">
                <FaPhoneAlt className="contact-icon" />
                <div>
                  <h6>Phone</h6>
                  <p>+966 583728629</p>
                </div>
              </div>

              <div className="contact-item">
                <FaMapMarkerAlt className="contact-icon" />
                <div>
                  <h6>Location</h6>
                  <p>Al Khobar, Saudi Arabia</p>
                </div>
              </div>
            </div>
          </div>
         <div className="text-center">
        <section className="reference-section">

      <div className="container">

        <div className="reference-card">

          <FaHandshake className="reference-icon"/>

          <h2>References</h2>

          <p>
            Professional references from previous employers and
            clients are available upon request.
          </p>

        </div>

      </div>

    </section>


         <p className="section-subtitle text-center" style={{color:"blue"}}>
        © 2026 Vaseema Ayoobkhan. Built with React & Bootstrap.
          
        </p>        
        </div> 
        </div>
       

      </div>
    </section>
  );
}

export default Contact;