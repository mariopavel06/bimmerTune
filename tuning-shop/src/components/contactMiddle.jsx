import {
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaClock,
  FaPaperPlane,
} from "react-icons/fa";

function Contact() {
  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div className="container text-center">
          <h1>Contact Us</h1>
          <p>
            Have questions about tuning, parts, or booking a service? Send us a
            message and we’ll get back to you as soon as possible.
          </p>
        </div>
      </section>

      <section className="contact-section">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-12">
              <div className="contact-info-card">
                <h2>Get In Touch</h2>
                <p className="contact-subtitle">
                  Reach out to our team for appointments, support, or custom
                  performance builds.
                </p>

                <div className="contact-info-item">
                  <div className="contact-icon">
                    <FaMapMarkerAlt />
                  </div>

                  <div>
                    <h4>Location</h4>
                    <p>Strada Malinului, Dambovita County, Romania</p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-icon">
                    <FaPhone />
                  </div>

                  <div>
                    <h4>Phone</h4>
                    <p>+40 732 546 088</p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-icon">
                    <FaEnvelope />
                  </div>

                  <div>
                    <h4>Email</h4>
                    <p>support@bimmertune.com</p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-icon">
                    <FaClock />
                  </div>

                  <div>
                    <h4>Working Hours</h4>
                    <p>Monday - Friday: 09:00 - 18:00</p>
                  </div>
                </div>
              </div>
            </div>
        </div>  
          <div className="contact-map-card">
            <div className="map-placeholder">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d22652.689417808666!2d25.881138725064933!3d44.789241298506674!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40b2409a1aed868f%3A0x6f9aa55969b450d8!2sUngureni!5e0!3m2!1sen!2sro!4v1779472744300!5m2!1sen!2sro"
                width="100%"
                height="280px"
                style={{border: 0}}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;
