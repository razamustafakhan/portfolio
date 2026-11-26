import React from "react";
import Navbar from "../../components/navbar/Navbar";
import Hero from "../../components/hero/Hero";
import Footer from "../../components/footer/Footer";
import Services from "../../components/services/Services";
import AboutMe from "../../components/aboutme/Aboutme";

const Home = () => (
  <>
    <Hero />
    <Navbar />
    <AboutMe />
    {/* <Skills /> */}
    {/* <Experience /> */}

    <Services />
    {/* <Contact /> */}
    <Footer />
  </>
);

export default Home;
