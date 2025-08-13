import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Certificates from "./components/Certificates";
import ContactUS from "./components/ContactUS";
import SplashCursor from './components/SplashCursor/SplashCursor.jsx';


function App() {
  return (
    <>
      <div className="bg-gray-900 w-full min-h-screen m-0">
        {/* <SplashCursor /> */}
        <Navbar />
        <Home />
        <About /> {/*QualificationTree component is added in about section */}
        <Skills />
        <Projects />
        <Certificates />
        <ContactUS />
      </div>
    </>
  )
}

export default App
