import { useEffect, useRef, type PropsWithChildren } from "react";
import styled from "styled-components";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";

const NavbarLayoutComponent = styled.ul<{ $showNavbar: boolean }>(
  ({ theme, $showNavbar }) => `
  display: flex;
  justify-content: space-around;
  align-items: center;
  list-style-type: none;

  @media screen and (max-width: ${theme.breakpoints.lg})  {
    display:flex;
    position:absolute;
    flex-direction:column;
    justify-content:center;
    background-color:${theme.background};
    height:100vh;
    width:100%;
    margin:0;
    padding:0 !important;
    top:0;
    left:0;
    width:100vw;
    z-index:11111;    
    transition:transform 1s, visibility 0s linear ${$showNavbar ? "0s" : "1s"};
    visibility:${$showNavbar ? "visible" : "hidden"};
    transform:${$showNavbar ? "none" : "translateY(-100vh)"};
  }
`
);

const CloseNavbarItem = styled.li(
  ({ theme }) => `
  display:none;

  @media screen and (max-width: ${theme.breakpoints.lg})  {
    display:block;
    position:absolute;
    top:16px;
    right:16px;
    z-index:111111;  
  }`
);

const CloseNavbar = styled.button(
  ({ theme }) => `
  padding:0;
  border:none;
  background:none;
  color:${theme.fontColor};
  font-size:${theme.navbarIconsSize};
  line-height:1;
  cursor:pointer;
`
);

type NavbarLayoutProps = PropsWithChildren<{
  showNavbar: boolean;
  clickHandler: () => void;
}>;

const NavbarLayout = (props: NavbarLayoutProps) => {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (props.showNavbar) closeButtonRef.current?.focus();
  }, [props.showNavbar]);

  const toggleNavbar = () => {
    props.clickHandler();
  };

  return (
    <NavbarLayoutComponent id="main-menu" $showNavbar={props.showNavbar}>
      <CloseNavbarItem>
        <CloseNavbar
          ref={closeButtonRef}
          type="button"
          aria-label="Close menu"
          onClick={toggleNavbar}
        >
          <FontAwesomeIcon icon={faXmark} />
        </CloseNavbar>
      </CloseNavbarItem>
      {props.children}
    </NavbarLayoutComponent>
  );
};

export default NavbarLayout;
