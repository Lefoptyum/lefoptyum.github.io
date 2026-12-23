import Hero from "./content/Hero.jsx";
import Projects from "./content/Projects.jsx";
import Nav from "./Tailored/Nav.jsx";
import Scroll from "./utils/Scroll.jsx";

const Page = () => {
  return (
    <>
      <Scroll>
        <Nav />
        <Hero />
        <Projects />
      </Scroll>
    </>
  );
};

export default Page;
