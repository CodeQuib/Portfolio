import React, { useState } from 'react';
import emailjs from 'emailjs-com';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs.send(
      'service_bewmzp8',
      'template_c6qtzbb',
      {
        name: formData.name,
        email: formData.email,
        message: formData.message,
      },
      '1LMUWrWhzDiwceS1I'
    )
    .then(() => {
      alert('✅ Message sent successfully!');
      setFormData({ name: '', email: '', message: '' });
    })
    .catch((error) => {
      alert('❌ Failed to send message. Try again.');
      console.error(error);
    });
  };

  return (
        <div className="bg-gray-800 p-4 sm:p-6 md:p-8 rounded-xl w-full max-w-sm sm:max-w-md shadow-lg shadow-purple-600/40 text-white">
      <form
        onSubmit={handleSubmit}
        className="w-full"
      >
        <h3 className="text-lg sm:text-xl font-semibold mb-4 border-b border-purple-400 pb-2 flex items-center justify-center gap-2 text-purple-200">
         
         Mail
       </h3>
        <div className="mb-4">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full p-2 sm:p-3 rounded-md bg-[#1c1c2a] border border-purple-600 placeholder-purple-400 text-white focus:outline-none focus:ring-2 focus:ring-purple-400 text-sm sm:text-base"
          />
        </div>

        <div className="mb-4">
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full p-2 sm:p-3 rounded-md bg-[#1c1c2a] border border-purple-600 placeholder-purple-400 text-white focus:outline-none focus:ring-2 focus:ring-purple-400 text-sm sm:text-base"
          />
        </div>

        <div className="mb-6">
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
            rows="4"
            className="w-full p-2 sm:p-3 rounded-md bg-[#1c1c2a] border border-purple-600 placeholder-purple-400 text-white focus:outline-none focus:ring-2 focus:ring-purple-400 text-sm sm:text-base resize-none"
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-fuchsia-500 to-cyan-500 hover:bg-purple-600 hover:opacity-90 transition p-2 sm:p-3 rounded-md text-white font-semibold flex justify-center items-center gap-2 text-sm sm:text-base"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 sm:w-5 sm:h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2.25 2.25 0 002.22 0L21 8m-9 6.75V21" />
          </svg>
          Send Message
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
