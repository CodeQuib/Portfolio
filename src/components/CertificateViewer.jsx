import React, { useState } from 'react';

const CertificateViewer = ({ imagePath }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Thumbnail with hover overlay */}
              <div
          className="relative w-full max-w-md cursor-pointer group flex flex-wrap justify-center items-center bg-[#1B1B29] rounded-lg shadow-lg transition-all p-6"
          onClick={() => setIsOpen(true)}
        >
          <img
            src={imagePath}
            alt="Certificate Thumbnail"
            style={{ width: 'calc(100% - 48px)', height: 'auto' }}
            className="shadow-lg object-cover transition-all duration-300 transform group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-opacity-60 flex items-center justify-center rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="text-gray-600 text-lg font-semibold">View Certificate</span>
          </div>
        </div>

      {/* Fullscreen Image Viewer */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
          <div className="relative w-full max-w-5xl">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-white text-xl bg-gray-700 px-3 py-1 rounded hover:bg-red-600"
            >
              ✕
            </button>
            <img
              src={imagePath}
              alt="Full Certificate"
              className="w-full max-h-screen object-contain rounded-lg"
            />
          </div>
        </div>
      )}
    </>
  );
};

export default CertificateViewer;
