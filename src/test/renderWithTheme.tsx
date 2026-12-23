import type { ReactElement } from "react";
import { render } from "@testing-library/react";
import { ThemeProvider } from "styled-components";
import { base, light } from "../themes";

export const renderWithTheme = (element: ReactElement) =>
  render(
    <ThemeProvider theme={{ ...base, ...light }}>{element}</ThemeProvider>
  );
