import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { GiHamburgerMenu } from "react-icons/gi";
import { AiOutlineClose } from "react-icons/ai";

// Each page renders its own Navbar, so it remounts on every navigation.
// Play the logo's entrance once per visit, not on every page change.
let logoIntroPlayed = false;

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [playIntro] = useState(() => !logoIntroPlayed);
  useEffect(() => {
    logoIntroPlayed = true;
  }, []);
  const location = useLocation();

  const links = [
    { to: "/", label: "Home" },
    { to: "/stories", label: "Our Cancer Stories" },
    { to: "/event", label: "Events" },
    { to: "/donate", label: "Donate" },
    { to: "/team", label: "The Team" },
    { to: "/allblog", label: "Blog" },
    { to: "/support", label: "Contact" },
  ];

  return (
    <div className="sticky top-0 z-[99999999] w-full px-[16px] md:px-[30px] pt-[16px]">
      <div className="mx-auto flex max-w-[1180px] flex-row items-center justify-between rounded-full bg-white/95 backdrop-blur px-[10px] py-[6px] shadow-lg shadow-black/5 ring-1 ring-black/5">
        <Link to="/" className="group flex items-center pl-[8px]" aria-label="Home">
          <img
            src="/asset/oncologyLogo.svg"
            alt=""
            className={`h-[52px] md:h-[60px] motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:scale-[1.03] ${
              playIntro ? "motion-safe:animate-logo-in" : ""
            }`}
          />
        </Link>

        <nav className="hidden lg:flex">
          <ul className="flex flex-row items-center gap-[26px] text-brand-ink text-[15px]">
            {links.map((link) => (
              <Link to={link.to} key={link.to}>
                <li
                  className={`cursor-pointer hover:text-brand-blue ${
                    location.pathname === link.to ? "text-brand-blue font-semibold" : ""
                  }`}
                >
                  {link.label}
                </li>
              </Link>
            ))}
          </ul>
        </nav>

        <Link
          to="/support"
          className="hidden lg:inline-flex items-center gap-2 rounded-full bg-brand-magenta hover:bg-brand-magenta-dark text-white text-[14px] font-semibold pl-5 pr-[6px] py-[6px] transition-colors"
        >
          Donate
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20">
            ↗
          </span>
        </Link>

        <button
          onClick={() => setShowMenu(!showMenu)}
          className="lg:hidden pr-[6px] text-brand-ink text-[20px]"
          aria-label="Toggle menu"
        >
          {showMenu ? <AiOutlineClose /> : <GiHamburgerMenu />}
        </button>
      </div>

      {showMenu && (
        <div className="mx-auto mt-3 max-w-[1180px] rounded-3xl bg-white shadow-lg ring-1 ring-black/5 lg:hidden">
          <ul className="flex flex-col gap-1 p-4">
            {links.map((link) => (
              <Link to={link.to} key={link.to} onClick={() => setShowMenu(false)}>
                <li className="cursor-pointer rounded-xl px-3 py-2.5 text-brand-ink hover:bg-brand-blue-light hover:text-brand-blue">
                  {link.label}
                </li>
              </Link>
            ))}
          </ul>
          <div className="p-4 pt-0">
            <a
              href="https://pgmerchants.paylodeservices.com/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 rounded-full bg-brand-magenta hover:bg-brand-magenta-dark text-white font-semibold py-3"
            >
              Donate Now
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
