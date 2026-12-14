module.exports = {
  // namootatech.com is not serving, so URLs point at the live address.
  siteUrl: process.env.SITE_URL || 'https://namoota.qwabi.co.za',
  generateRobotsTxt: true,
  exclude: ['/app', '/app/*', '/login'],
  robotsTxtOptions: {
    policies: [{ userAgent: '*', allow: '/', disallow: ['/app', '/login', '/api/'] }],
  },
};
