import React from 'react';

const ProjectCard = ({ img, heading, paragraph, demoLink }) => {
  return (
    <div className="bg-[#1B1B29] rounded-xl p-4 w-full max-w-sm shadow-lg transition-all hover:text-purple-900 hover:-translate-y-1 hover:scale-105 backdrop-blur-md border-[1px] border-unactive">
      <div className="bg-[#2B2B3C] rounded-lg overflow-hidden">
        <img src={img} alt={heading} className="w-full h-48 object-center" />
      </div>

      <div className="p-4 space-y-2">
        <h3 className="text-lg font-semibold bg-gradient-to-r from-fuchsia-500 to-cyan-500 bg-clip-text text-transparent">{heading}</h3>
        <p className="text-sm text-gray-300">{paragraph}</p>

        <div className="pt-3">
          <a
            href={demoLink}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-to-r from-fuchsia-500 to-cyan-500 text-white text-sm font-bold border-2 px-2.5 py-1.5 rounded-4xl border-none hover:from-purple-600 hover:to-purple-400 hover:underline"
          >
            Live ↗
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
