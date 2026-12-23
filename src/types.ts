import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import type { SimpleIcon } from "simple-icons";

export type ResponsiveImage = {
  src: string;
  srcset?: string;
  w: number;
  h: number;
};

export type Technology = {
  name: string;
  icon: SimpleIcon;
};

export type ProjectLink = {
  label: string;
  icon: IconDefinition;
  url: string;
};

export type Project = {
  title: string;
  description: string;
  image: ResponsiveImage;
  imageAlt: string;
  isFeatured?: boolean;
  stats?: { value: string; label: string }[];
  technologies: Technology[];
  links: ProjectLink[];
};

export type TerminalCommand = {
  path: string;
  useDollarSign: boolean;
  command: string[];
  commandType: "inline" | "column" | "list";
  isMain: boolean;
};

export type TerminalWindow = {
  title: string;
  data: TerminalCommand[];
};
