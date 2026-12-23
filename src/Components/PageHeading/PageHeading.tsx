import { useEffect } from "react";
import styled from "styled-components";

const siteTitle = "Daniel-Iosif Morohoschi | Front-end Engineer";

const HiddenHeading = styled.h1`
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
`;

// Sets the browser tab title and gives screen readers a heading for the page
const PageHeading = ({ children }: { children: string }) => {
  useEffect(() => {
    document.title = `${children} | Daniel-Iosif Morohoschi`;

    return () => {
      document.title = siteTitle;
    };
  }, [children]);

  return <HiddenHeading>{children}</HiddenHeading>;
};

export default PageHeading;
