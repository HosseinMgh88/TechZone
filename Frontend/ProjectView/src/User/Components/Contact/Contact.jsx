import "../Styles/Contact.css"
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";
function Contact() {
  return (
    <section className="contact">
      <div className="section-heading">
        <h2>Contact Us</h2>
        <p>We'd love to hear from you.</p>
      </div>
      <div className="contact-content">
        <div className="contact-form">
          <form>
            <h2>Send us a Message</h2>
            <div className="form-group">
              <input type="text" required placeholder="Enter your name" />
            </div>
            <div className="form-group">
              <input type="email" required placeholder="Enter your Email" />
            </div>
            <div className="form-group">
              <input type="text" required placeholder="Enter your Subject" />
            </div>
            <div className="form-group">
              <input type="text" required placeholder="Write your Message"/>
            </div>
            <button type="submit">Send Message</button>
          </form>
        </div>
        <div className="contact-cards">
            <div className="contact-card">
                <span><FiMail/></span>
                <h3>Email</h3>
                <article>Have a question? Send us a message anytime.</article>
                <p>techzone.support@gmail.com</p>
            </div>
            <div className="contact-card">
                <span><FiPhone/></span>
                <h3>Phone</h3>
                <article>Need quick help? Give us a call.</article>
                <p>+98 905 158 4385</p>
            </div>
            <div className="contact-card">
                <span><FiMapPin/></span>
                <h3>Location</h3>
                <article>We're based in Fars, Abadeh.</article>
                <p>Fars - Abadeh - Soghad</p>
            </div>
        </div>
      </div>
    </section>
  );
}
export default Contact
