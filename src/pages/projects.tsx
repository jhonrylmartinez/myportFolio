import Navbar from "./components/Navbar";

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Contact', href: '/contact' },
];


const projects = [
  {
    title: "TBD",
    description: "",
    image: "", 
    demoLink: "https://yourportfolio.com",
    githubLink: "https://github.com/yourusername/portfolio",
  },
  {
    title: "TBD",
    description: "",
    image: "",
    demoLink: "#",
    githubLink: "https://github.com/yourusername/task-manager",
  },
  {
    title: "TBD",
    description: "",
    image: "",
    demoLink: "#",
    githubLink: "https://github.com/yourusername/ecommerce-store",
  },
];

export default function Projects() {
  return (
    <>
      <Navbar links={navLinks} />
      <main className="min-h-screen bg-gray-50 px-6 py-16">
        <div className="max-w-5xl mx-auto text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">Projects</h1>
          <p className="text-xl text-gray-700 max-w-xl mx-auto">
            My Projects
          </p>
        </div>

        {/* Projects Grid */}
        <div className="max-w-6xl mx-auto grid gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map(({ title, description, image, demoLink, githubLink }, idx) => (
            <div
              key={idx}
              className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col"
            >
              {/* Project image */}
              <img
                src={image}
                alt={`${title} screenshot`}
                className="w-full h-48 object-cover"
              />

              {/* Card content */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-2xl font-semibold mb-2">{title}</h3>
                <p className="text-gray-700 flex-grow">{description}</p>

                {/* Links */}
                <div className="mt-4 flex gap-4">
                  {demoLink && (
                    <a
                      href={demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 transition"
                    >
                      Live Demo
                    </a>
                  )}
                  {githubLink && (
                    <a
                      href={githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 border border-gray-600 text-gray-600 rounded hover:bg-gray-600 hover:text-white transition"
                    >
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
