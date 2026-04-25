function Footer({ rollNo, links }) {
  return (
    <footer className="bg-gray-800 text-white p-6 mt-10">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        
        <p className="text-sm">
          © {rollNo}
        </p>

        <ul className="flex flex-col md:flex-row gap-3">
          {links.map((link, index) => (
            <li key={index} className="hover:text-yellow-400 cursor-pointer">
              {link}
            </li>
          ))}
        </ul>

      </div>
    </footer>
  );
}

export default Footer;