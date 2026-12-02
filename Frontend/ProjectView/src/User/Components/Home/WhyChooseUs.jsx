import "../../../Root.css";
import "../Styles/WhyChooseUs.css";
import { FiShield, FiTruck, FiLock, FiHeadphones } from "react-icons/fi";
function WhyChooseUs() {
  const features = [
    {
      icon: <FiShield/>,
      title: "Trusted Quality",
      description: "Carefully selected products from trusted brands.",
    },
    {
      icon: <FiTruck/>,
      title: "Fast & Reliable Delivery",
      description: "Get your tech delivered quickly and safely.",
    },
    {
      icon: <FiLock/>,
      title: "Secure Shopping",
      description: "Your information and purchases are protected.",
    },
    {
      icon: <FiHeadphones/>,
      title: "Customer Support",
      description: "We're here whenever you need help.",
    },
  ];
  return (
    <section className="why-choose-us">
      <div className="section-badge">
        <h3>Why Choose Us</h3>
      </div>
      <div className="section-heading">
        <h2>Why Choose TechZone</h2>
        <p>Everything you need for a smarter tech experience.</p>
        <hr className="line" />
      </div>
      <div className="features">
        {features.map((feature, i) => (
            <div className="feature" key={i + 1}>
                <span>{feature.icon}</span>
                <h3>{feature.title}</h3>
                <article>{feature.description}</article>
            </div>
        ))}
      </div>
    </section>
  );
}
export default WhyChooseUs;
