import React from "react";
import Content from "../utils/Content.jsx";
import Carousel from "../utils/Carousel.jsx";
import bricks from "../../assets/flairs/bricks-svgrepo-com.svg";
import coins from "../../assets/flairs/coin-svgrepo-com.svg";
import cube from "../../assets/flairs/cube-alt-1-svgrepo-com.svg";
import hammer from "../../assets/flairs/hammer-svgrepo-com.svg";
import helmet from "../../assets/flairs/helmet-svgrepo-com.svg";
import fuzz1 from "../../assets/flairs/fuzz1.svg";
import fuzz2 from "../../assets/flairs/fuzz2.svg";
import fuzz3 from "../../assets/flairs/fuzz3.svg";
import SET from "../Tailored/SET.jsx";

const Hero = () => {
  return (
    <Content id="hero" className="cflex">
      {/* Wave divider */}
      <svg
        className="wave-divider"
        viewBox="0 0 1440 120"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M1440 21.21V120H0V21.21C120 35.07 240 42 360 42s240-6.93 360-20.79c88.328-8.794 154.574-14.333 198.738-16.618A3120.562 3120.562 0 0 1 1080 .42c120 0 240 6.93 360 20.79z"></path>
      </svg>

      {/* flairs and content */}
      <SET className="bi flair-set fuzz1" i={17}>
        <img className="flair fuzz" src={fuzz1} alt="" />
      </SET>
      <SET className="bi flair-set fuzz2" i={17}>
        <img className="flair fuzz" src={fuzz2} alt="" />
      </SET>
      <SET className="bi flair-set fuzz3" i={17}>
        <img className="flair fuzz" src={fuzz3} alt="" />
      </SET>
      <SET className="bi flair-set bricks" i={17}>
        <img className="flair bricks" src={bricks} alt="Bricks" />
      </SET>
      <SET className="bi flair-set coins" i={17}>
        <img className="flair coins" src={coins} alt="Coins" />
      </SET>
      <SET className="bi flair-set cube" i={17}>
        <img className="flair cube" src={cube} alt="Cube" />
      </SET>
      {/* Actual content */}
      <div className="hero-cnt cflex">
        <div className="hcs cflex">
          <div className="hero-header cflex">
            <h1 className="stg ud" style={{ "--i": 15 }}>
              Hi Im <br /> Lefoptyum
            </h1>
            <SET className="rl flair-set hammer-set" i={15}>
              <img className="flair hammer" src={hammer} alt="Hammer" />
            </SET>
            <SET className="ud flair-set helmet-set" i={15}>
              <img className="flair helmet" src={helmet} alt="Helmet" />
            </SET>
          </div>
          <p className="stg du" style={{ "--i": 16 }}>
            I'm a Roblox Developer specializing in building high-poly CSG
            buildings, with around 5 years of experience in this field.
          </p>

          <div className="btn-list cflex">
            <SET className="ud" i={17}>
              <button className="btn-alt active ">Get in Touch</button>
            </SET>
            <SET className="ud" i={18}>
              <button className="btn-alt">Learn More</button>
            </SET>
          </div>
        </div>
        <div className="cflex hcs hero-carousel stg rl" style={{ "--i": 15 }}>
          <Carousel />
        </div>
      </div>
    </Content>
  );
};

export default Hero;
