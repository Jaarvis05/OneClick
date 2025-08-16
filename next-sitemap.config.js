/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'http://www.oneclickevents.info',
  generateRobotsTxt: true,      // (optional) Generates robots.txt
  changefreq: 'monthly',        // default change frequency
  priority: 0.7,                // default priority
  sitemapSize: 5000,            // max URLs per sitemap
  exclude: ['/admin'],          // optional: exclude specific paths
};
