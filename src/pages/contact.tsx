import Navbar from './components/Navbar';
import { navLinks } from './data/navLinks';
import { FaUser, FaEnvelope, FaCommentDots } from 'react-icons/fa';

export default function Contact() {
  return (
    <>
      <Navbar links={navLinks} />
      <main className="min-h-screen bg-gradient-to-tr bg-slate-50 flex flex-col items-center justify-center px-6 py-20">
        {/* Title + Intro */}
        <div className="max-w-3xl text-center mb-16">
          <h1 className="text-6xl font-extrabold text-gray-900 mb-4 tracking-tight">
            Let&apos;s Talk
          </h1>
          <p className="text-lg text-gray-800/80">
            Whether you have a question or just want to say hi, I’m all ears! Send me a message below.
          </p>
        </div>

        {/* Contact Section - split layout */}
        <div className="max-w-4xl w-full bg-white rounded-3xl shadow-xl flex flex-col md:flex-row overflow-hidden">
          {/* Left side - contact info / message */}
          <div className="bg-gray-600 text-white p-12 flex flex-col justify-center md:w-1/2">
            <h2 className="text-4xl font-semibold mb-6">Get in Touch</h2>
            <p className="mb-4 text-gray-200">
              I’m here to help and answer any question you might have. 
              Reach out and I’ll get back to you as soon as I can.
            </p>
            <p className="italic text-gray-300">You can also email me directly at:</p>
            <a
              href="mailto:youremail@example.com"
              className="mt-2 underline hover:text-white transition"
            >
              youremail@example.com
            </a>
          </div>

          {/* Right side - inputs with floating labels & icons */}
          <form className="md:w-1/2 p-10 flex flex-col gap-6" noValidate>
            {/* Name */}
            <div className="relative">
              <FaUser className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                className="w-full pl-10 border-b-2 border-gray-300 focus:border-gray-600 outline-none text-gray-800 py-2 placeholder-transparent peer"
              />
              <label
                htmlFor="name"
                className="absolute left-10 top-2 text-gray-400 text-sm transition-all peer-placeholder-shown:top-6 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-300 peer-focus:top-2 peer-focus:text-gray-600 peer-focus:text-sm"
              >
                Your Name
              </label>
            </div>

            {/* Email */}
            <div className="relative">
              <FaEnvelope className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400" />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                required
                className="w-full pl-10 border-b-2 border-gray-300 focus:border-gray-600 outline-none text-gray-800 py-2 placeholder-transparent peer"
              />
              <label
                htmlFor="email"
                className="absolute left-10 top-2 text-gray-400 text-sm transition-all peer-placeholder-shown:top-6 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-300 peer-focus:top-2 peer-focus:text-gray-600 peer-focus:text-sm"
              >
                Your Email
              </label>
            </div>

            {/* Message */}
            <div className="relative">
              <FaCommentDots className="absolute top-4 left-3 text-gray-400" />
              <textarea
                name="message"
                placeholder="Your Message"
                required
                rows={4}
                className="w-full pl-10 border-b-2 border-gray-300 focus:border-gray-600 outline-none text-gray-800 py-2 resize-none placeholder-transparent peer"
              />
              <label
                htmlFor="message"
                className="absolute left-10 top-2 text-gray-400 text-sm transition-all peer-placeholder-shown:top-8 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-300 peer-focus:top-2 peer-focus:text-gray-600 peer-focus:text-sm"
              >
                Your Message
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="self-start bg-gray-600 text-white font-semibold py-3 px-8 rounded-full hover:bg-gray-700 transition shadow-lg"
            >
              Send
            </button>
          </form>
        </div>
      </main>
    </>
  );
}
