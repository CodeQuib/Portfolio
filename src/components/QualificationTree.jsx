import React from 'react';

const qualifications = [
  {
    title: "B.Tech in CSE",
    details: [
      "Galgotias College of Engineering and Technology (2022-2026)",
      "Greater Noida, U.P. India",
      "Currently pursuing.",
    ],
  },
  {
    title: "Intermediate - PCM",
    details: [
      "Varanasi Public School",
      "Varanasi, U.P. India",
      "Completed in 2021 with 93% marks.",
    ],
  },
  {
    title: "High School",
    details: [
      "Varanasi Public School",
      "Varanasi, U.P. India",
      "Completed in 2019 with 94.6% marks.",
    ],
  },
];

const QualificationTree = () => {
  return (
    <div id="qualifications" className="w-full bg-gray-900 px-6 flex flex-col items-center">
      <h1 className="text-3xl bg-gradient-to-r from-fuchsia-500 to-cyan-500 bg-clip-text text-transparent sm:text-4xl md:text-5xl font-bold text-center">
        Qualifications
      </h1>
      <div className="w-36 h-1 border-b-4 border-cyan-400 rounded-2xl mt-4 mb-12"></div>

      <div className="relative border-l-2 border-cyan-500 pl-6 space-y-10 max-w-3xl">
        {qualifications.map((item, index) => (
          <div key={index} className="relative">
            {/* Dot */}
            <div className="absolute -left-[36px] top-1 w-6 h-6 bg-cyan-500 rounded-full border-4 border-gray-900"></div>

            {/* Card */}
            <div className="bg-gray-800/70 p-6 rounded-lg shadow-lg backdrop-blur-md hover:scale-105 transition-transform">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-fuchsia-500 to-cyan-500 bg-clip-text text-transparent mb-2">
                {item.title}
              </h3>
              {item.details.map((line, i) => (
                <p key={i} className="text-gray-300 text-sm mb-1">{line}</p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QualificationTree;
