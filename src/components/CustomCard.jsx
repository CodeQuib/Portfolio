import React from 'react';

const CustomCard = ({ heading, paragraphs }) => {
  return (
            <div className="max-w-md w-[345px] h-[200px] bg-gray-800/70 transition-all hover:text-purple-900 hover:-translate-y-1 hover:scale-110 backdrop-blur-md border-[1px] border-unactive rounded-xl shadow-lg p-6 relative">
          <h2 className="text-2xl font-bold mb-4 bg-gradient-to-r from-fuchsia-500 to-cyan-500 bg-clip-text text-transparent">
            {heading}
          </h2>
          {paragraphs.map((text, index) => (
            <p key={index} className="text-gray-300 mb-2">
          {text}
        </p>
      ))}
    </div>
  );
};

export default CustomCard;
