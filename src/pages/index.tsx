import { FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa';
import Navbar from './components/Navbar';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Contact', href: '/contact' },
];

const socialLinks = [
  { label: 'Facebook', href: 'https://facebook.com/yourprofile', icon: <FaFacebookF /> },
  { label: 'Instagram', href: 'https://instagram.com/yourprofile', icon: <FaInstagram /> },
  { label: 'TwitterX', href: 'https://twitter.com/yourprofile', icon: <FaTwitter /> },
];

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background GIF */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10 flex justify-center items-center">
        <img
          src="/codingBgImage.gif"
          alt="Background animation"
          className="w-500 h-250 object-contain opacity-100"
        />
      </div>

      {/* Content on top */}
      <Navbar links={navLinks} socialLinks={socialLinks} />
      <main className="min-h-screen flex flex-col px-4 relative z-10 mt-20 mx-20">
        
        {/* Container for marquee */}
        <div 
          className="overflow-hidden whitespace-nowrap border border-gray-300 rounded p-2"
          style={{ width: '100%', maxWidth: '600px' }} // adjust as needed
        >
          <h1
            className="text-5xl font-bold inline-block"
            style={{
              textShadow: '0 0 5px #fff, 0 0 10px #aaa, 0 0 20px #999, 0 0 40px #666',
              animation: 'marquee 10s linear infinite',
              willChange: 'transform',
            }}
          >
            Jhonryl Martinez
          </h1>
        </div>

        <p
          className="text-xl text-gray-700 max-w-xl mt-6"
          style={{
            textShadow: '0 0 3px #ccc, 0 0 6px #bbb',
          }}
        >
      Junior Full-Stack Developer | IT Engineer | Java Developer
        </p>
      </main>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(-100%);
          }
          50% {
            transform: translateX(100%);
          }
          100% {
            transform: translateX(-100%);
          }
        }
      `}</style>
    </div>
  );
}
