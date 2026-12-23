import NavbarElement, { type NavbarLink } from "./NavbarElement";
import NavbarLayout from "../Layouts/NavbarLayout";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";
import styled from "styled-components";
import { useRef, useState } from "react";
import { useEscapeKey } from "../../hooks/useEscapeKey";

const OpenNavbar = styled.button(
  ({ theme }) => `
  display:none;
  position: absolute;
  padding:0;
  border:none;
  background:none;
  line-height:1;
  color:${theme.fontColor};
  font-size:${theme.navbarIconsSize};
  cursor:pointer;
  top: 17px;
  right: 17px;

  @media screen and (max-width: ${theme.breakpoints.lg})  {
    display:block;
  }`
);

const NavbarComponent = styled.nav(
  ({ theme }) => `
  @media screen and (max-width: ${theme.breakpoints.lg})  {
    display:flex;
    height:${theme.navbarHeightOnMobile}; 
    justify-content:end;
  }`
);

const NavbarLinks: NavbarLink[] = [
  {
    title: "home",
    path: "/",
    type: "link",
    order: { desktop: "1", mobile: "1" },
  },
  {
    title: "about me",
    path: "/about",
    type: "link",
    order: { desktop: "2", mobile: "2" },
  },
  {
    path: "/",
    type: "logo",
    order: { desktop: "3", mobile: "5" },
  },
  {
    title: "experience",
    path: "/experience",
    type: "link",
    order: { desktop: "4", mobile: "3" },
  },
  {
    title: "portfolio",
    path: "/portfolio",
    type: "link",
    order: { desktop: "5", mobile: "4" },
  },
];

const Navbar = () => {
  const [showNavbar, setShowNavbar] = useState(false);
  const openButtonRef = useRef<HTMLButtonElement>(null);

  const toggleNavbar = () => {
    setShowNavbar(!showNavbar);
  };

  const hideNavbar = () => {
    setShowNavbar(false);
  };

  const closeNavbar = () => {
    hideNavbar();
    openButtonRef.current?.focus();
  };

  useEscapeKey(showNavbar, closeNavbar);

  return (
    <NavbarComponent
      aria-label="Main"
      onTouchMove={hideNavbar}
      onWheel={hideNavbar}
    >
      <NavbarLayout showNavbar={showNavbar} clickHandler={closeNavbar}>
        {NavbarLinks.map((navbarElement, index) => {
          return (
            <NavbarElement
              clickHandler={hideNavbar}
              key={index}
              navbarLink={navbarElement}
            />
          );
        })}
      </NavbarLayout>
      <OpenNavbar
        ref={openButtonRef}
        type="button"
        aria-label="Open menu"
        aria-expanded={showNavbar}
        aria-controls="main-menu"
        onClick={toggleNavbar}
      >
        <FontAwesomeIcon icon={faBars} />
      </OpenNavbar>
    </NavbarComponent>
  );
};

export default Navbar;
