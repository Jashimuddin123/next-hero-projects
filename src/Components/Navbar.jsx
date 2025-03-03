"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X } from "lucide-react"; // Icons for mobile menu

const Navbar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { title: "Service", path: "/service" },
    { title: "Contact", path: "/contact" },
    { title: "About", path: "/about" },
    { title: "Blogs", path: "/blogs" },
    { title: "Post", path: "/posts" },
    { title: "Meals", path: "/mealpage" },
  ];

  const handleLogin = () => {
    router.push("/login");
  };

  return (
    <nav className="bg-sky-800 py-4 px-6">
      <div className="flex justify-between items-center">
        {/* Logo */}
<Link href="/">
<h1 className="text-white font-bold text-lg">Next Hero</h1>

</Link>
        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6">
          {navLinks.map((link) => (
            <li key={link.path}>
              <Link
                href={link.path}
                className={`px-4 py-2 rounded ${
                  pathname === link.path ? "bg-white text-sky-800" : "text-white"
                }`}
              >
                {link.title}
              </Link>
            </li>
          ))}
        </ul>

        {/* Login Button (Visible in Desktop) */}
        <button
          onClick={handleLogin}
          className="hidden md:block bg-black text-white px-4 py-2 rounded"
        >
          Login
        </button>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu (Dropdown) */}
      {isOpen && (
        <ul className="md:hidden flex flex-col items-center mt-4 space-y-4 bg-sky-900 py-4 rounded">
          {navLinks.map((link) => (
            <li key={link.path}>
              <Link
                href={link.path}
                className="text-white px-4 py-2 block"
                onClick={() => setIsOpen(false)}
              >
                {link.title}
              </Link>
            </li>
          ))}
          <li>
            <button onClick={handleLogin} className="bg-black text-white px-4 py-2 rounded">
              Login
            </button>
          </li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
