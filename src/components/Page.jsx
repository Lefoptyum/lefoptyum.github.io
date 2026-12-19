import Hero from "./content/Hero.jsx";
import Nav from "./Tailored/Nav.jsx";
import Scroll from "./utils/Scroll.jsx";

const Page = () => {
  return (
    <>
      <Scroll>
        <Nav />
        <Hero />
      </Scroll>
    </>
  );
};

export default Page;
