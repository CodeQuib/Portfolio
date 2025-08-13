import React from 'react';
import { FaLinkedin, FaInstagram, FaGithub } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';

const SocialLinks = () => {
  return (
    <div className="bg-gray-800 p-4 sm:p-6 md:p-8 rounded-xl w-full max-w-sm sm:max-w-md shadow-lg shadow-purple-600/40 text-white">
      <h3 className="text-lg sm:text-xl font-semibold mb-4 border-b border-purple-400 pb-2 flex items-center gap-2 text-purple-200">
        <span className="inline-block w-2 h-2 rounded-full bg-purple-500"></span>
        Connect With Me
      </h3>

      <div className="space-y-4">
        {/* LinkedIn */}
        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 sm:gap-4 bg-[#1c1c2a] hover:bg-[#2a2a3f] transition p-3 sm:p-4 rounded-md border border-purple-600"
        >
          <FaLinkedin className="text-blue-500 text-2xl sm:text-3xl md:text-4xl" />
          <div>
            <div className="font-bold text-sm sm:text-base">LinkedIn</div>
          </div>
        </a>

        {/* Instagram */}
        <a
          href="https://www.instagram.com/_saquib_666/?next=%2F"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 sm:gap-4 bg-[#1c1c2a] hover:bg-[#2a2a3f] transition p-3 sm:p-4 rounded-md border border-purple-600"
        >
          <FaInstagram className="text-pink-500 text-2xl sm:text-3xl md:text-4xl" />
          <div>
            <div className="font-bold text-sm sm:text-base">Instagram</div>
          </div>
        </a>

        {/* GitHub */}
        <a
          href="https://github.com/CodeQuib"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 sm:gap-4 bg-[#1c1c2a] hover:bg-[#2a2a3f] transition p-3 sm:p-4 rounded-md border border-purple-600"
        >
          <FaGithub className="text-gray-300 text-2xl sm:text-3xl md:text-4xl" />
          <div>
            <div className="font-bold text-sm sm:text-base">Github</div>
          </div>
        </a>

        {/* LeetCode */}
        <a
          href="https://leetcode.com/u/Saquib_Md/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 sm:gap-4 bg-[#1c1c2a] hover:bg-[#2a2a3f] transition p-3 sm:p-4 rounded-md border border-purple-600"
        >
          <SiLeetcode className="text-yellow-400 text-2xl sm:text-3xl md:text-4xl" />
          <div>
            <div className="font-bold text-sm sm:text-base">LeetCode</div>
          </div>
        </a>
      </div>
    </div>
  );
};

export default SocialLinks;
