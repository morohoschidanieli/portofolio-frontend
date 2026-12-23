import Console from "../Terminal/Terminal";
import ExperienceLayout from "../Layouts/ExperienceLayout";
import PageHeading from "../PageHeading/PageHeading";

const Experience = () => {
  const windowData = [
    {
      title: "experience",
      data: [
        {
          path: "daniel",
          useDollarSign: true,
          command: ["cd experience"],
          commandType: "inline",
          isMain: false,
        },
        {
          path: "daniel/experience",
          useDollarSign: true,
          command: ["ls"],
          commandType: "inline",
          isMain: true,
          useColumns: false,
        },
        {
          path: "Presidio(front-end engineer)",
          useDollarSign: false,
          command: [
            "May 2025 - Present",
            "Migrating a customer-facing travel and ticketing platform from a Vue SPA to Next.js and React 19.",
            "Built the packages feature and hotel map, and integrated an interactive seat map.",
            "Introduced React Query and Feature-Sliced Design; improved error handling and SEO metadata.",
            "> next.js, react, typescript, react query, material ui, scss, prismic, redis, fastly, elasticsearch",
          ],
          commandType: "list",
          isMain: false,
          useColumns: false,
        },
        {
          path: "Endava(front-end dev)",
          useDollarSign: false,
          command: [
            "Jul 2022 - May 2025",
            "Worked on 13 live match dashboards for a major football organization and helped migrate 2 from Angular to React.",
            "Worked on a full stack banking blockchain proof of concept with a React demo application.",
            "Developed a payment SDK, and customized and deployed Azure B2C applications for multiple brands.",
            "> react, next.js, typescript, redux toolkit, rtk query, react query, node.js, express, prisma, postgresql, azure, jest",
          ],
          commandType: "list",
          isMain: false,
          useColumns: false,
        },
        {
          path: "Evozon(front-end dev)",
          useDollarSign: false,
          command: [
            "Aug 2021 - Jun 2022",
            "Built an internal company portal covering contacts, vacations and accounting, with role-based admin features.",
            "> thymeleaf, jsp, jquery, sass, bootstrap",
          ],
          commandType: "list",
          isMain: false,
          useColumns: false,
        },
        {
          path: "Siemens(front-end dev intern)",
          useDollarSign: false,
          command: [
            "May 2021 - Jul 2021",
            "Built an online library with user accounts, a wishlist and a shopping cart.",
            "> angular 11, typescript, rxjs, firebase, sass, bootstrap",
          ],
          commandType: "list",
          isMain: false,
          useColumns: false,
        },
      ],
    },
  ];

  return (
    <ExperienceLayout>
      <PageHeading>Experience</PageHeading>
      {windowData.map((data, index) => (
        <Console windowData={data} key={index}></Console>
      ))}
    </ExperienceLayout>
  );
};

export default Experience;
