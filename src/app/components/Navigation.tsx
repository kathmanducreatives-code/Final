export default function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6 md:px-12">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="text-white/90 tracking-wide" style={{ fontWeight: 600 }}>
          Prasidha Sarawagi
        </div>
        <ul className="flex gap-8 items-center">
          <li>
            <a href="#home" className="text-white/70 hover:text-white transition-colors">
              Home
            </a>
          </li>
          <li>
            <a href="#about" className="text-white/70 hover:text-white transition-colors">
              About
            </a>
          </li>
          <li>
            <a href="#lab" className="text-white/70 hover:text-white transition-colors">
              Lab
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
