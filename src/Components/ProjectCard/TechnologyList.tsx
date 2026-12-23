import styled from "styled-components";
import type { Technology } from "../../types";

const List = styled.ul`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
`;

const Technology = styled.li(
  ({ theme }) => `
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  border-radius: 25px;
  background-color: ${theme.tagBackground};
  font-size: 0.875rem;
`
);

const Icon = styled.svg`
  flex-shrink: 0;
  width: 18px;
  height: 18px;
  fill: currentColor;
`;

const TechnologyList = ({ technologies }: { technologies: Technology[] }) => {
  return (
    <List aria-label="Technologies">
      {technologies.map(({ name, icon }) => (
        <Technology key={name}>
          <Icon viewBox="0 0 24 24" aria-hidden="true">
            <path d={icon.path} />
          </Icon>
          {name}
        </Technology>
      ))}
    </List>
  );
};

export default TechnologyList;
