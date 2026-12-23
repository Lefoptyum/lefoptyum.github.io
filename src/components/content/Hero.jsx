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

const Hero = () => {
  return (
    <Content id="hero" className="cflex">
      {/* flairs and content */}
      <img className="flair fuzz fuzz1" src={fuzz1} alt="" />
      <img className="flair fuzz fuzz2" src={fuzz2} alt="" />
      <img className="flair fuzz fuzz3" src={fuzz3} alt="" />
      <img className="flair bricks" src={bricks} alt="Bricks" />
      <img className="flair coins" src={coins} alt="Coins" />
      <img className="flair cube" src={cube} alt="Cube" />
      {/* Actual content */}
      <div className="hero-cnt cflex">
        <div className="hcs cflex">
          <div className="hero-header cflex">
            <h1>
              Hi Im <br /> Lefoptyum{" "}
            </h1>
            <img className="flair helmet" src={helmet} alt="Helmet" />

            <img className="flair hammer" src={hammer} alt="Hammer" />
          </div>
          <p>
            I'm a Roblox Developer specializing in building high-poly CSG
            buildings, with around 5 years of experience in this field.
          </p>

          <div className="btn-list cflex">
            <button className="btn-alt active">Get in Touch</button>
            <button className="btn-alt">Learn More</button>
          </div>
        </div>
        <div className="cflex hcs hero-carousel">
          <Carousel />
        </div>
      </div>

      <svg
        class="wave-divider"
        viewBox="0 0 1440 120"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M1440 21.21V120H0V21.21C120 35.07 240 42 360 42s240-6.93 360-20.79c88.328-8.794 154.574-14.333 198.738-16.618A3120.562 3120.562 0 0 1 1080 .42c120 0 240 6.93 360 20.79z"></path>
      </svg>
    </Content>
  );
};

export default Hero;
