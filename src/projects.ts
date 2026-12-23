import {
  siChakraui,
  siExpress,
  siFirebase,
  siGithubactions,
  siI18next,
  siJquery,
  siMui,
  siNodedotjs,
  siPython,
  siRaspberrypi,
  siReact,
  siRedux,
  siSocketdotio,
  siStyledcomponents,
  siTypescript,
  siVite,
} from "simple-icons";
import {
  faArrowUpRightFromSquare,
  faGlobe,
} from "@fortawesome/free-solid-svg-icons";
import { faChrome, faGithub } from "@fortawesome/free-brands-svg-icons";
import type { Project } from "./types";
import dualIpInfoImage from "./assets/images/projects/dual-ip-info.webp?w=400;800;1600&format=webp&quality=80&as=img";
import smartHomeImage from "./assets/images/projects/smart-home-monitoring.webp?w=400;756&format=webp&quality=80&as=img";
import colorAvatarImage from "./assets/images/projects/color-avatar.webp?w=400;800&format=webp&quality=80&as=img";

export const githubProfileUrl =
  "https://github.com/morohoschidanieli?tab=repositories";

export const projects: Project[] = [
  {
    title: "Dual IP Info",
    description:
      "Open source Chrome extension that shows your public and private IP addresses, with location details, IP history and change notifications.",
    image: dualIpInfoImage,
    imageAlt: "Dual IP Info extension open in the browser on a laptop",
    isFeatured: true,
    stats: [
      { value: "900+", label: "users" },
      { value: "5/5", label: "store rating" },
      { value: "19", label: "languages" },
    ],
    technologies: [
      { name: "React", icon: siReact },
      { name: "TypeScript", icon: siTypescript },
      { name: "Redux Toolkit", icon: siRedux },
      { name: "Chakra UI", icon: siChakraui },
      { name: "i18next", icon: siI18next },
      { name: "Vite", icon: siVite },
      { name: "GitHub Actions", icon: siGithubactions },
    ],
    links: [
      {
        label: "Add to Chrome",
        icon: faChrome,
        url: "https://chromewebstore.google.com/detail/dual-ip-info/mkogjkljakhdcbajpejnkkmfhngbojhi",
      },
      { label: "Website", icon: faGlobe, url: "https://dualipinfo.online" },
      {
        label: "Source code",
        icon: faGithub,
        url: "https://github.com/morohoschidanieli/dual-ip-info",
      },
    ],
  },
  {
    title: "Smart Home Monitoring",
    description:
      "Bachelor's thesis. A Raspberry Pi collects data from temperature, humidity and motion sensors, and a web interface shows it in real time.",
    image: smartHomeImage,
    imageAlt: "Smart home dashboard on several devices",
    technologies: [
      { name: "Raspberry Pi", icon: siRaspberrypi },
      { name: "Python", icon: siPython },
      { name: "Node.js", icon: siNodedotjs },
      { name: "Express", icon: siExpress },
      { name: "Socket.IO", icon: siSocketdotio },
      { name: "Firebase", icon: siFirebase },
      { name: "jQuery", icon: siJquery },
    ],
    links: [],
  },
  {
    title: "Color Avatar",
    description:
      "Web page for creating personalized avatars, with different shapes, colors and a random generator.",
    image: colorAvatarImage,
    imageAlt: "Color Avatar page on a laptop, a tablet and a phone",
    technologies: [
      { name: "React", icon: siReact },
      { name: "TypeScript", icon: siTypescript },
      { name: "styled-components", icon: siStyledcomponents },
      { name: "Material UI", icon: siMui },
    ],
    links: [
      {
        label: "Live demo",
        icon: faArrowUpRightFromSquare,
        url: "https://morohoschidanieli.github.io/create-avatar/",
      },
      {
        label: "Source code",
        icon: faGithub,
        url: "https://github.com/morohoschidanieli/create-avatar",
      },
    ],
  },
];
