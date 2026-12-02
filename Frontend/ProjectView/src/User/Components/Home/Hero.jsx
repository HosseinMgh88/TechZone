import "../Styles/Hero.css";
import "../../../Root.css";
import { FiBox, FiGrid, FiHeadphones } from "react-icons/fi";
function Hero() {
  const statistics = [
    {
      title: "20+",
      text: "Products",
      icon: <FiBox />,
    },
    {
      title: "5",
      text: "Categories",
      icon: <FiGrid />,
    },
    {
      title: "24/7",
      text: "Support",
      icon: <FiHeadphones />,
    },
  ];
  return (
    <section className="hero">
      <div className="overlay"></div>
      <div className="hero-text">
        <h1>Power Your World With Next-Generation Technology</h1>

        <p>
          Explore premium laptops, smartphones, audio devices, accessories, and
          more. Discover powerful technology designed to make your everyday life
          smarter, faster, and better.
        </p>

        <div className="hero-buttons">
          <button className="primary">
            <span>Shop Now</span>
          </button>
          <button className="secondary">Explore Products</button>
        </div>
        <div className="statistics">
          {statistics.map((statistic, index) => (
            <div className="statistic" key={index}>
              <span>{statistic.icon}</span>
              <h2>{statistic.title}</h2>
              <h3>{statistic.text}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default Hero;
