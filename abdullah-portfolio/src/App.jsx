import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";


function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About/>
      <Services/>
      <section id="skills" className="h-screen px-10 pt-28">Skills</section>
      <section id="portfolio" className="h-screen px-10 pt-28">Portfolio</section>
      <section id="contact" className="h-screen px-10 pt-28">Contact</section>
    </>
  );
}

export default App;