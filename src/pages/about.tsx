import Navbar from "./components/Navbar";

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Contact', href: '/contact' },
];

export default function About() {
  return (
    <>
      <Navbar links={navLinks} />
      <main className="min-h-screen bg-gray-50 px-6 py-20">
        {/* Page Title */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">About Me</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Junior Full-stack Developer | IT Engineer | Java Developer
          </p>
        </div>

        {/* Education Section */}
       <section className="max-w-4xl mx-auto flex flex-col items-center text-center bg-white rounded-xl shadow-md p-8 mb-16">
  {/* Image */}
  <img
    src="/usc.svg" // Make sure this image exists in /public
    alt="University Logo"
    className="w-40 h-40 rounded-full object-cover mb-6"
  />

  {/* Text */}
  <div>
    <h2 className="text-3xl font-semibold text-blue-700 mb-4">🎓 Education</h2>
    <p className="text-gray-700 text-lg mb-2">
      <strong>University:</strong> University of San Carlos Talamban Campus
    </p>
    <p className="text-gray-700 text-lg mb-2">
      <strong>Degree:</strong> Certificate in Computer Technology
    </p>
    <p className="text-gray-700 text-lg">
      <strong>Graduation Year:</strong> 2025
    </p>
  </div>
</section>


        {/* Tech Stack */}
        <section className="max-w-5xl mx-auto mb-16">
          <h2 className="text-3xl font-semibold text-green-700 text-center mb-6">🛠️ Tech Stack</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              'Java', 'JavaScript', 'React', 'Node.js', 'Tailwind CSS',
              'MySQL', 'MongoDB', 'Git & GitHub', 'VS Code',
            ].map((tech, index) => (
              <span
                key={index}
                className="bg-gray-200 px-4 py-2 rounded-full text-gray-800 font-medium shadow hover:bg-gray-300 transition"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Personal Summary */}
        <section className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-semibold text-purple-700 mb-4">👋 A Bit About Me</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            I'm a passionate and detail-oriented developer who enjoys turning ideas into real-world applications.
            I specialize in both front-end and back-end development and love working with modern tech like React,
            Node.js, and Tailwind CSS. I’m currently sharpening my skills while building personal and collaborative projects.
          </p>
        </section>
      </main>
    </>
  );
}
