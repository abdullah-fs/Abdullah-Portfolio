import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Skills from "./components/Skills";
import Journey from "./components/Journey";


function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About/>
      <Services/>
      <Skills/>
     <Journey/>
      <section id="contact" className="h-screen px-10 pt-28">Contact</section>
    </>
  );
}

export default App;