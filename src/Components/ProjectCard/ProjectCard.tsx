import styled from "styled-components";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import H2 from "../Headings/H2";
import TechnologyList from "./TechnologyList";
import type { Project } from "../../types";

const Card = styled.article<{ $isFeatured?: boolean }>(
  ({ theme, $isFeatured }) => `
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 28px;
  border: 2px solid transparent;
  border-radius: 1rem;
  background: ${
    $isFeatured
      ? `linear-gradient(${theme.cardBackground}, ${theme.cardBackground}) padding-box, ${theme.gradientColor} border-box`
      : theme.cardBackground
  };
  box-shadow: ${theme.cardShadow};
  color: ${theme.fontColor};
  grid-column: ${$isFeatured ? "1 / -1" : "auto"};

  @media screen and (max-width: ${theme.breakpoints.lg})  {
    grid-column: auto;
    padding: 20px;
  }
`
);

const ProjectImage = styled.img<{ $isFeatured?: boolean }>(
  ({ $isFeatured }) => `
  display: block;
  width: 100%;
  height: ${$isFeatured ? "auto" : "220px"};
  max-height: ${$isFeatured ? "420px" : "220px"};
  object-fit: contain;
`
);

const Description = styled.p`
  margin: 0;
  line-height: 1.5;
`;

const Stats = styled.dl`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px 40px;
  margin: 0;
`;

const Stat = styled.div`
  display: flex;
  flex-direction: column-reverse;
`;

const StatValue = styled.dd`
  margin: 0;
  font-size: 1.75rem;
  font-weight: 700;
`;

const Links = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: auto;
`;

const ProjectLink = styled.a(
  ({ theme }) => `
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border: 2px solid ${theme.fontColor};
  border-radius: 25px;
  color: ${theme.fontColor};
  font-weight: 500;
  text-decoration: none;
  transition: background-color .3s, color .3s;

  &:hover, &:focus-visible {
    background-color: ${theme.fontColor};
    color: ${theme.background};
  }
`
);

const ProjectCard = ({ project }: { project: Project }) => {
  return (
    <Card $isFeatured={project.isFeatured}>
      <ProjectImage
        src={project.image.src}
        srcSet={project.image.srcset}
        sizes={
          project.isFeatured
            ? "(max-width: 899px) 90vw, 780px"
            : "(max-width: 899px) 90vw, 370px"
        }
        width={project.image.w}
        height={project.image.h}
        alt={project.imageAlt}
        loading={project.isFeatured ? "eager" : "lazy"}
        $isFeatured={project.isFeatured}
      />
      <H2>{project.title}</H2>
      <Description>{project.description}</Description>
      {project.stats && (
        <Stats>
          {project.stats.map((stat) => (
            <Stat key={stat.label}>
              <dt>{stat.label}</dt>
              <StatValue>{stat.value}</StatValue>
            </Stat>
          ))}
        </Stats>
      )}
      <TechnologyList technologies={project.technologies} />
      {project.links.length > 0 && (
        <Links>
          {project.links.map((link) => (
            <ProjectLink
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`${link.label}: ${project.title}`}
            >
              <FontAwesomeIcon icon={link.icon} />
              {link.label}
            </ProjectLink>
          ))}
        </Links>
      )}
    </Card>
  );
};

export default ProjectCard;
