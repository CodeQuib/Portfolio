import { FaLinkedin, FaInstagram, FaGithub, FaEnvelope } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';

function ContactUS() {
  return (
    <section id="contact" className="w-full bg-gray-800 flex flex-col items-center py-8 md:py-16 px-4 sm:px-6">
      <div className="text-3xl md:text-5xl bg-gradient-to-r from-slate-300 to-slate-500 bg-clip-text text-transparent font-bold text-center">
        Designed with care, built with code
      </div>
      <div className='text-2xl md:text-3xl font-bold mt-3 bg-gradient-to-r from-fuchsia-500 to-cyan-500 bg-clip-text text-transparent'>Get In Touch!</div>
      <div className='flex'>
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
            <footer className="text-center text-gray-500 text-xs sm:text-sm py-4 px-4 mt-8">
                &copy; {new Date().getFullYear()} Md Saquib. All rights reserved.
              </footer>
    </section>
  );
}
export default ContactUS;