import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { logo } from "../assets";
import { cn } from "../lib/utils";
import { styles } from "../styles";
import DarkModeToggle from "./DarkModeToggle";

const MAX_SCROLL_HEIGHT = 100;

interface NavBarProps {
  isDarkMode: boolean;
  setDarkMode: (checked: boolean) => void;
}
const Navbar = ({ isDarkMode, setDarkMode }: NavBarProps) => {
  const [, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      if (scrollTop > MAX_SCROLL_HEIGHT) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        styles.paddingX,
        "fixed top-0 z-20 flex w-full items-center py-3",
        {
          "bg-davys-gray dark:bg-tertiary": scrolled,
          "bg-transparent": !scrolled,
        },
      )}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-2"
          onClick={() => {
            setActive("");
            window.scrollTo(0, 0);
          }}
        >
          <img src={logo} alt="logo" className="size-5 object-contain" />
          <p className="text-cadet-graydark:text-white flex cursor-pointer text-[18px] font-bold sm:block">
            philippe.gerhardt
          </p>
        </Link>

        <div className="pr-6">
          <DarkModeToggle isDarkMode={isDarkMode} setDarkMode={setDarkMode} />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
