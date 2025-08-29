import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/router';

interface NavLink {
  label: string;
  href: string;
  icon?: React.ReactNode;
}

interface NavbarProps {
  links: NavLink[];
  socialLinks?: NavLink[];
}

const Navbar: React.FC<NavbarProps> = ({ links, socialLinks }) => {
  const router = useRouter();

  return (
    <nav className="bg-white shadow-md py-4 px-6 flex justify-between items-center max-w-8xl mx-auto">
      {/* Logo on the left */}
      <Link href="/" className="flex items-center space-x-2">
  
    <div className="w-10 h-10 overflow-hidden rounded-full">
      <Image src="/codingLogo.jpg" alt="My Logo" width={40} height={40} />
    </div>
  
</Link>

      {/* Main navigation */}
      <div className="flex space-x-8">
        {links.map((link) => {
          const isActive = router.pathname === link.href;

          return (
            <Link key={link.href} href={link.href} className={`relative pb-1 text-gray-700 hover:text-gray-600 ${
                  isActive
                    ? 'text-gray-600 font-semibold after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-full after:bg-gray-600'
                    : ''
                }`}>
             
                {link.label}
              
            </Link>
          )
        })}
      </div>

      {/* Social links */}
      {socialLinks && (
        <div className="flex space-x-6">
          {socialLinks.map((social) => (
            <a
              key={social.href}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-700 hover:text-gray-600 flex items-center space-x-2"
              aria-label={social.label}
            >
              {social.icon}
              <span className="sr-only">{social.label}</span>
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
