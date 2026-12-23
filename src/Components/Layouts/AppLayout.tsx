import styled, { useTheme } from "styled-components";
import type { PropsWithChildren } from "react";
import type { ThemeName } from "../../themes";

const BaseLayout = styled.div(
  ({ theme }) => `
    position:relative;
    font-family:${theme.fonts.Roboto} !important;
    height: 100%;
    text-align: center;
    background-color: ${theme.background};
    -webkit-transition:${theme.backgroundColorTransition};
    -ms-transition:${theme.backgroundColorTransition};
    transition:${theme.backgroundColorTransition};
  `
);

const LayoutGrid = styled.div(
  ({ theme }) => `
    display: grid;
    left: 0;
    right: 0;
    margin-left: auto;
    margin-right: auto;
    min-height: 100vh;
    text-align: center;
    grid-template-rows: 100px auto 100px;
    background-color: ${theme.background};
    max-width: ${theme.breakpoints.lg};
    -webkit-transition:${theme.backgroundColorTransition};
    -ms-transition:${theme.backgroundColorTransition};
    transition:${theme.backgroundColorTransition};

    @media screen and (max-width: ${theme.breakpoints.lg})  {
      grid-template-rows: 60px 1fr 100px;
    }
  `
);

const ChangeTheme = styled.button(
  ({ theme }) => `
  position: absolute;
  right: 0;
  padding: 10px;
  border: none;
  background: none;
  font: inherit;
  cursor: pointer;
  z-index: 111;

  @media screen and (max-width: ${theme.breakpoints.lg})  {
    right:auto;
    left:7px;
  }
`
);

type AppLayoutProps = PropsWithChildren<{
  currentTheme: ThemeName;
  onSelectTheme: () => void;
}>;

const AppLayout = (props: AppLayoutProps) => {
  const themeContext = useTheme();

  return (
    <BaseLayout>
      <ChangeTheme
        type="button"
        title="Change theme"
        aria-label={`Switch to ${
          props.currentTheme === "light" ? "dark" : "light"
        } theme`}
        onClick={props.onSelectTheme}
      >
        <span aria-hidden="true">{themeContext.changeThemeIcon}</span>
      </ChangeTheme>
      <LayoutGrid>{props.children}</LayoutGrid>
    </BaseLayout>
  );
};

export default AppLayout;
