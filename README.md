# 🚀 Personal Portfolio 🚀

Welcome to my portfolio page! This repository contains the source code for my personal portfolio website, where I showcase information about myself, the projects I've worked on, and my skills.

## 👨‍💻 About Me

Hello, I'm Daniel-Iosif Morohoschi, and I'm a front-end engineer. With commercial experience since 2021, I have worked with various technologies and frameworks to create innovative web solutions.

## 🔗 View Website

You can view my portfolio website here: https://morohoschidanieliosif.site/

## 📸 Screenshots

![Screenshot 1](docs/images/homepage.png)
![Screenshot 2](docs/images/aboutme.png)
![Screenshot 3](docs/images/experience.png)
![Screenshot 4](docs/images/projects.png)
![Screenshot 5](docs/images/homepage-mobile.png)
![Screenshot 6](docs/images/aboutme-mobile.png)
![Screenshot 7](docs/images/experience-mobile.png)
![Screenshot 8](docs/images/projects-mobile.png)

## 🔧 Skills

**Front-end:** typescript, javascript, react js, next.js, react query, redux toolkit, rtk query, zustand, material ui, tailwind css, shadcn/ui, chakra ui, styled-components, next-intl, html5, css3, sass, bootstrap, jquery, accessibility (wcag)

**Back-end & Databases:** nodejs, express, prisma, json-web-token, postgresql, mysql, mongodb, firebase, redis

**Tools:** git, jest, react testing library, postman, burp suite, elasticsearch, prismic, fastly, azure, figma, jira

**AI Tools:** claude code, cursor, github copilot, gemini cli

**Exposed To:** vue, angular, java, javaserver pages, python, ruby on rails

## ✅ Tests

```bash
npm test             # runs all tests once
npm run test:watch   # runs them again after each change
npm run typecheck    # checks the types
```

They also run on GitHub for each pull request to `develop` or `master`.

## 🚧 Develop environment

Changes pushed to `develop` are published at https://morohoschidanieliosif.site/dev/, marked with a DEV badge and hidden from search engines. The live website is not affected.

When everything looks right, open a pull request from `develop` to `master`.

## 🖼️ Images

Images are compressed and resized during the build. Add the original file to `src/assets/images` and import it with the widths you need:

```js
import image from "./assets/images/projects/example.png?w=400;800;1600&format=webp&as=img";
```

`image` then holds `src`, `srcset`, `w` and `h` for the `<img>` tag.

## 🚢 Releases

1. Update `version` in `package.json`.
2. Merge to `master`. The website is deployed, then the GitHub release is created, with notes generated from the merged pull requests.

If the version did not change, the website is deployed without a new release.

## 🌐 Contact

If you'd like to get in touch with me or discuss potential collaborations, you can reach me at morohoschidaniel.dev@icloud.com or using my website.
