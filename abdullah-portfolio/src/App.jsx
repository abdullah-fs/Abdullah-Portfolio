import Navbar from './components/Navbar'

function App() {
  return (
    <>
      <Navbar />
      <section id="home" className="h-screen p-10">Home</section>
      <section id="about" className="h-screen p-10">About</section>
      <section id="services" className="h-screen p-10">Services</section>
      <section id="skills" className="h-screen p-10">Skills</section>
      <section id="portfolio" className="h-screen p-10">Portfolio</section>
      <section id="contact" className="h-screen p-10">Contact</section>
    </>
  )
}

export default App