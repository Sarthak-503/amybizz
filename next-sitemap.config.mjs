
/** @type {import('next-sitemap').IConfig} */
const config = {
  siteUrl: "https://amybizz.com/",
  outDir: './out',
  generateRobotsTxt: true,
  sitemapSize: 50000,
  generateIndexSitemap: false,
  transform: async (config, path) => {
    return {
      loc: path,
    };
  },
};


export default config;