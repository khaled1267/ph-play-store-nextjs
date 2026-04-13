import logoImg from "../../public/logo.png";
import Link from "next/link"; // 'react-router' এর বদলে 'next/link'
import { FaGithub } from "react-icons/fa";
import Image from "next/image";
import Mylink from "./Mylink";

const Navbar = () => {
  const navItems = [
    { path: "/", text: "Home" },
    { path: "/apps", text: "Apps" },
    { path: "/installedApps", text: "Installationapps" },
    { path: "/dashboard", text: "Dashboard" },
    
  ];

  return (
    <nav className="shadow">
      <div className="flex justify-between gap-4 items-center py-[8px] container mx-auto">
        {/* width এবং height দেওয়া ভালো অথবা layout responsive ব্যবহার করা */}
        <Image src={logoImg} alt="logo" width={50} height={50} />
        
        <ul className="flex justify-between gap-6 items-center">
          {navItems.map((item, index) => (
            <li key={index}>
              {/* Next.js এ 'to' এর বদলে 'href' হবে */}
              <Mylink href={item.path} className="hover:text-purple-500 transition">
                {item.text}
              </Mylink>
            </li>
          ))}
        </ul>

        <button className="btn bg-purple-500 text-white flex items-center gap-2 px-4 py-2 rounded">
          <FaGithub />
          Contribute
        </button>
      </div>
    </nav>
  );
};

export default Navbar;