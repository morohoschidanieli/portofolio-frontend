import styled from "styled-components";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import PortfolioLayout from "../Layouts/PortfolioLayout";
import PageHeading from "../PageHeading/PageHeading";
import ProjectCard from "../ProjectCard/ProjectCard";
import { githubProfileUrl, projects } from "../../projects";

const MoreProjects = styled.a(
  ({ theme }) => `
  grid-column: 1 / -1;
  justify-self: center;
  margin-bottom: 40px;
  color: ${theme.fontColor};
  font-weight: 500;
`
);

const Portfolio = () => {
  return (
    <PortfolioLayout>
      <PageHeading>Portfolio</PageHeading>
      {projects.map((project) => (
        <ProjectCard key={project.title} project={project} />
      ))}
      <MoreProjects href={githubProfileUrl} target="_blank" rel="noreferrer">
        <FontAwesomeIcon icon={faGithub} /> More projects on GitHub
      </MoreProjects>
    </PortfolioLayout>
  );
};

export default Portfolio;
