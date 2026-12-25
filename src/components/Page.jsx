import Hero from "./content/Hero.jsx";
import Projects from "./content/Projects.jsx";
import Nav from "./Tailored/Nav.jsx";
import Scroll from "./utils/Scroll.jsx";
import Socials from "./utils/Socials.jsx";

const Page = () => {
  return (
    <>
      <Scroll>
        <Socials className="left" />
        <Nav />
        <Hero />
        <Projects />
        <Socials className="right" />
      </Scroll>
    </>
  );
};

export default Page;
