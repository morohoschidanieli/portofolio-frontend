interface ImportMetaEnv {
  readonly REACT_APP_CONTACT_SERVER_LINK?: string;
  readonly REACT_APP_VIEWS_SERVER_LINK?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

// Images imported with ?...&as=img, processed by vite-imagetools
declare module "*&as=img" {
  const image: import("./types").ResponsiveImage;
  export default image;
}

// Images imported with ?...&format=webp, without a list of sizes
declare module "*&format=webp" {
  const src: string;
  export default src;
}
