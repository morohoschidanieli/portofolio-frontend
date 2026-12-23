import Console from "../Terminal/Terminal";
import AboutLayout from "../Layouts/AboutLayout";
import PageHeading from "../PageHeading/PageHeading";
import type { TerminalWindow } from "../../types";

const AboutMe = () => {
  const windowData: TerminalWindow[] = [
    {
      title: "about me",
      data: [
        {
          path: "daniel",
          useDollarSign: true,
          command: ["cat aboutme"],
          commandType: "inline",
          isMain: false,
        },
        {
          path: "daniel/aboutme",
          useDollarSign: true,
          command: [
            "Hello! I'm Daniel. I'm a front-end engineer at Presidio, with commercial experience since 2021, specializing in TypeScript, React and Next.js. I studied Electronics, Telecommunications and Information Technology at Technical University of Cluj-Napoca, where I also completed a master's degree in 2024. I am curious, open to new technologies and new challenges, and I use AI tools in my daily work.",
          ],
          commandType: "inline",
          isMain: true,
        },
      ],
    },
    {
      title: "skills",
      data: [
        {
          path: "daniel",
          useDollarSign: true,
          command: ["cd skills"],
          commandType: "inline",
          isMain: false,
        },
        {
          path: "daniel/skills",
          useDollarSign: true,
          command: ["ls"],
          commandType: "inline",
          isMain: true,
        },
        {
          path: "Front-end",
          useDollarSign: false,
          command: [
            "typescript",
            "javascript",
            "react js",
            "next.js",
            "react query",
            "redux toolkit",
            "rtk query",
            "zustand",
            "material ui",
            "tailwind css",
            "shadcn/ui",
            "chakra ui",
            "styled-components",
            "next-intl",
            "html5",
            "css3",
            "sass",
            "bootstrap",
            "jquery",
            "accessibility (wcag)",
          ],
          commandType: "column",
          isMain: false,
        },
        {
          path: "Back-end & Databases",
          useDollarSign: false,
          command: [
            "nodejs",
            "express",
            "prisma",
            "json-web-token",
            "postgresql",
            "mysql",
            "mongodb",
            "firebase",
            "redis",
          ],
          commandType: "column",
          isMain: false,
        },
        {
          path: "Tools",
          useDollarSign: false,
          command: [
            "git",
            "jest",
            "react testing library",
            "postman",
            "burp suite",
            "elasticsearch",
            "prismic",
            "fastly",
            "azure",
            "figma",
            "jira",
          ],
          commandType: "column",
          isMain: false,
        },
        {
          path: "AI Tools",
          useDollarSign: false,
          command: [
            "claude code",
            "cursor",
            "github copilot",
            "gemini cli",
          ],
          commandType: "column",
          isMain: false,
        },
        {
          path: "Exposed To",
          useDollarSign: false,
          command: [
            "vue",
            "angular",
            "java",
            "javaserver pages",
            "python",
            "ruby on rails",
          ],
          commandType: "column",
          isMain: false,
        },
      ],
    },
    {
      title: "hobbies",
      data: [
        {
          path: "daniel",
          useDollarSign: true,
          command: ["cd hobbies"],
          commandType: "inline",
          isMain: false,
        },
        {
          path: "daniel/hobbies",
          useDollarSign: true,
          command: ["ls"],
          commandType: "inline",
          isMain: true,
        },
        {
          path: "",
          useDollarSign: false,
          command: [
            "🏋️‍♀️ sport",
            "⚽️ football",
            "🎸 guitar",
            "✈️ traveling",
            "🕹 gaming",
            "🎥 movies",
          ],
          commandType: "list",
          isMain: false,
        },
      ],
    },
  ];

  return (
    <AboutLayout>
      <PageHeading>About me</PageHeading>
      {windowData.map((data, index) => (
        <Console windowData={data} key={index}></Console>
      ))}
    </AboutLayout>
  );
};

export default AboutMe;
