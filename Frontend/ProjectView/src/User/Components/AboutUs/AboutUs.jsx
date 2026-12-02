import {Link} from "react-router-dom"
import "../../../Root.css"
import "../Styles/AboutUs.css"
function AboutUs() {
  return (
    <section className="about-us">
      <div className="about-hero">
        <div className="orb blue"></div>
        <div className="orb purple"></div>
        <div className="orb blue"></div>
        <div className="orb purple"></div>
        <div className="section-heading">
          <h2>About TechZone</h2>
          <p> Modern technology, simple shopping, and a better experience. </p>
          <article>
            TechZone is a modern technology store built to make discovering and
            shopping for quality tech products simple and enjoyable.{" "}
          </article>
        </div>
      </div>
      <div className="our-mission">
        <div className="section-heading">
            <h2>Our Mission</h2>
        </div>
        <article>
          Our mission is to create a simple, reliable, and enjoyable way to
          discover modern technology and find the right products for your needs.
        </article>
      </div>
      <div className="what-we-offer">
        <div className="section-heading">
            <h2>What We Offer</h2>
        </div>
        <div className="cards">
            <div className="card">
                <h3>Quality Products</h3>
                <p>Carefully selected tech products</p>
            </div>
            <div className="card">
                <h3>Easy Shopping</h3>
                <p>A simple and smooth way to find what you need</p>
            </div>
            <div className="card">
                <h3>Secure Service</h3>
                <p>A reliable experience from browsing to checkout</p>
            </div>
            <div className="card">
                <h3>Customer Care</h3>
                <p>Support when you need help with your shopping</p>
            </div>
        </div>
      </div>
      <div className="cta">
        <div className="section-heading">
            <h2>Find your next tech</h2>
            <p>Discover technology made for your everyday life.</p>
            <Link to="/products">Explore Products</Link>
        </div>
      </div>
    </section>
  );
}
export default AboutUs
