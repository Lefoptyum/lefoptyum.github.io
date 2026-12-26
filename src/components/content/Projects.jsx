import React from "react";
import Content from "../utils/Content";
import Gallery from "../utils/Gallery";
import hImg1 from "../../assets/lefo-fra39.jpg";
import hImg2 from "../../assets/lefo-highlands7.jpg";
import hImg3 from "../../assets/lefo-newroad3.jpg";
import hImg4 from "../../assets/lefo-flobby.jpg";
import Showcase from "../utils/Showcase";

const Projects = () => {
  return (
    <Content id="projects" className="cflex">
      <h1>My Projects:</h1>
      <Gallery
        img={hImg1}
        title={"Manor"}
        desc="asdadasdasdasdsadasdasdasd"
        className="right"
        plaq={`(2021) passion project modeled after Newroad`}
      />
      <Gallery
        img={hImg2}
        title={"Doom HQ"}
        desc="asdadasdasdasdsadasdasdasd"
        className="left"
        plaq={"(2022) Made for comission to @"}
      />
      <Gallery
        img={hImg3}
        title={"New Road"}
        desc="asdadasdasdasdsadasdasdasd"
        className="right"
        plaq={`(2021) passion project modeled after Newroad`}
      />
      <Gallery
        img={hImg4}
        title={"Lost Lobby"}
        desc="asdadasdasdasdsadasdasdasd"
        className="left"
        plaq={"(2022) Made for comission to @"}
      />
      {/* <Showcase /> */}
    </Content>
  );
};

export default Projects;
