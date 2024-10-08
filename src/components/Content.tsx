import { Tooltip } from "flowbite-react";
import { useState } from "react";
import { AiOutlineFundProjectionScreen, AiOutlineHome } from "react-icons/ai";
import { BiBook } from "react-icons/bi";
import { BsPersonWorkspace } from "react-icons/bs";
import { MdMessage } from "react-icons/md";
import { cn } from "../lib/utils";

interface LinkProps {
  activeNav: string;
  children: React.ReactNode;
  href: string;
  onClick: () => void;
}
const Link = ({ href, children, onClick, activeNav }: LinkProps) => {
  return (
    <a
      href={href}
      onClick={onClick}
      className={cn("hover:text-cyan-400 flex bg-transparent p-4 text-lg", {
        "text-gray-400": activeNav === href,
      })}
    >
      {children}
    </a>
  );
};

const links = [
  { text: "Home", href: "#", icon: <AiOutlineHome /> },
  { text: "Formation", href: "#formation", icon: <BiBook /> },
  { text: "Projet", href: "#projet", icon: <AiOutlineFundProjectionScreen /> },
  { text: "Expérience", href: "#experience", icon: <BsPersonWorkspace /> },
  { text: "Contact", href: "#contact", icon: <MdMessage /> },
];

const Content = () => {
  const [activeNav, setActiveNav] = useState("#");
  return (
    <div className="fixed bottom-2 left-2/4 z-50 flex w-max -translate-x-1/2 gap-3 rounded-3xl bg-davys-gray/60 px-2 py-0 backdrop-blur-lg dark:bg-davys-gray/50">
      {links.map((link, index) => (
        <Tooltip key={index} content={link.text} placement="top">
          <Link
            href={link.href}
            onClick={() => setActiveNav(link.href)}
            activeNav={activeNav}
          >
            {link.icon}
          </Link>
        </Tooltip>
      ))}
    </div>
  );
};

export default Content;
