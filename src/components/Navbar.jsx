import { FaLinkedin, FaGithub, FaTwitter, FaInstagram, FaEye, FaDownload } from 'react-icons/fa';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between border-b border-[var(--border-color)]">
      <div className="flex flex-shrink-0 items-center">
        <h1 className="mx-2 text-2xl font-bold cursor-pointer text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors">
          Priya<span className="text-[var(--accent-secondary)]">.Dev</span>
        </h1>
      </div>
      <div className="m-8 flex items-center justify-center gap-4">
        <ThemeToggle />
        <div className="flex items-center gap-2">
          <div className="relative group">
            <button className="flex items-center gap-2 rounded-lg bg-[var(--accent-secondary)] px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:opacity-90 transition-all">
              Resume
            </button>
            {/* Dropdown */}
            <div className="absolute right-0 top-full mt-2 w-40 origin-top-right rounded-lg border border-[var(--border-color)] bg-[var(--bg-secondary)] shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform z-50">
              <div className="py-1">
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-4 py-2 text-sm text-[var(--text-primary)] hover:bg-[var(--bg-primary)] hover:text-[var(--accent-primary)] transition-colors"
                >
                  <FaEye /> View
                </a>
                <a
                  href="/resume.pdf"
                  download="Priya_Darshini_Resume.pdf"
                  className="flex items-center gap-3 px-4 py-2 text-sm text-[var(--text-primary)] hover:bg-[var(--bg-primary)] hover:text-[var(--accent-primary)] transition-colors"
                >
                  <FaDownload /> Download
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
