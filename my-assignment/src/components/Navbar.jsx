function Navbar({ logo, links }) {
  return (
    <nav className="bg-gray-800 text-white p-4">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        
        <h1 className="text-2xl font-bold mb-3 md:mb-0">
          {logo}
        </h1>

        <ul className="flex flex-col md:flex-row gap-3 md:gap-6">
          {links.map((link, index) => (
            <li key={index} className="hover:text-yellow-400 cursor-pointer">
              {link}
            </li>
          ))}
        </ul>

      </div>
    </nav>
  );
}

export default Navbar;