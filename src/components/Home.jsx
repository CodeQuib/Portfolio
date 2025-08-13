import TextType from './TextType/TextType.jsx';
import profile from '../assets/profile.jpg';
import { FaLinkedin, FaInstagram, FaGithub, FaEnvelope } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import resume from '../assets/MDSAQUIB__Resume.pdf';

function Home() {
  return (
    <section id='home' className="min-h-screen md:mx-40 flex flex-col lg:flex-row items-center justify-between max-w-7xl mx-auto gap-y-6 lg:gap-x-8 py-8 md:py-16 px-4 lg:px-8 bg-gray-900 pt-24 md:pt-8">
      {/* Left: Profile Image */}
      <div className="w-40 h-40 sm:w-52 sm:h-52 md:w-64 md:h-64 lg:w-72 lg:h-72 rounded-full p-1 bg-gradient-to-r from-fuchsia-500 to-cyan-500 mb-4 lg:mb-0 order-1">
        <img 
          src={profile} 
          alt="Profile" 
          className="w-full h-full rounded-full object-cover"
        />
      </div>
      
      {/* Middle: Text Content */}
      <div id='first' className="flex-1 text-center lg:text-left order-2 lg:order-2 px-2 lg:px-4">
        <TextType 
          text={["Hey there!", "I'm Md Saquib", "Frontend Developer"]}
          typingSpeed={75}
          pauseDuration={1500}
          showCursor={true}
          cursorCharacter="|"
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-fuchsia-500 to-cyan-500 bg-clip-text text-transparent"
        />
        <p className="text-base sm:text-lg md:text-xl text-gray-300 mt-4 max-w-2xl mx-auto lg:mx-0">
          Expertise in creating dynamic and responsive web applications.
          I specialize in building user-friendly interfaces using modern technologies.
        </p>
        <div className="mt-6 font-bold">
          <a
            href={resume}
            target='_blank'
            rel='noopener noreferrer'
            aria-label='Download Resume'
            className="bg-gradient-to-r from-fuchsia-500 to-cyan-500 hover:from-purple-600 hover:to-purple-400 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-3xl transition-all duration-300 text-sm sm:text-base"
          >
            Resume
          </a>

        </div>
      </div>
      
      {/* Right: Social Icons */}
      <div className='flex md:flex-col order-3'>
        {/* LinkedIn */}
        <a
          href="https://in.linkedin.com/in/md-saquib-baa102299"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 sm:gap-4 transition-all p-3 sm:p-4 rounded-md hover:-translate-y-1 hover:scale-110"
        >
          <FaLinkedin className="text-blue-500 text-2xl sm:text-3xl md:text-2xl" />
        </a>
        {/* Instagram */}
        <a
          href="https://www.instagram.com/_saquib_666/?next=%2F"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 sm:gap-4 hover:-translate-y-1 hover:scale-110 transition p-3 sm:p-4 rounded-md"
        >
          <FaInstagram className="text-pink-500 text-2xl sm:text-3xl md:text-2xl" />
        </a>

        {/* GitHub */}
        <a
          href="https://github.com/CodeQuib"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 sm:gap-4 hover:-translate-y-1 hover:scale-110 transition p-3 sm:p-4 rounded-md"
        >
          <FaGithub className="text-gray-300 text-2xl sm:text-3xl md:text-2xl" />
        </a>

        {/* LeetCode */}
        <a
          href="https://leetcode.com/u/Saquib_Md/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 sm:gap-4 hover:-translate-y-1 hover:scale-110 transition p-3 sm:p-4 rounded-md"
        >
          <SiLeetcode className="text-yellow-400 text-2xl sm:text-3xl md:text-2xl" />
        </a>

        {/* Email */}
        <a
          href="mailto:mdsaquib3165@gmail.com"
          className="flex items-center gap-3 sm:gap-4 hover:-translate-y-1 hover:scale-110 transition p-3 sm:p-4 rounded-md"
        >
          <FaEnvelope className="text-white text-2xl sm:text-3xl md:text-2xl" />
        </a>
      </div>
    </section>
  );
}
export default Home;