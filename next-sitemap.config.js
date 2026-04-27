/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://unipathafrica.com',
  generateRobotsTxt: true,
  sitemapSize: 7000,
  exclude: ['/api/*'],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/'],
      },
    ],
    additionalSitemaps: [
      `${process.env.NEXT_PUBLIC_SITE_URL || 'https://unipathafrica.com'}/sitemap.xml`,
    ],
  },
  changefreq: 'weekly',
  priority: 0.7,
  additionalPaths: async (config) => {
    const result = []
    // Blog posts
    const slugs = [
      'fully-funded-scholarships-african-students-2025',
      'study-in-germany-free-african-students',
      'cheapest-countries-to-study-abroad-africa',
      'chevening-scholarship-kenya-application-guide',
      'study-in-canada-african-student-2025',
    ]
    for (const slug of slugs) {
      result.push({ loc: `/blog/${slug}`, changefreq: 'monthly', priority: 0.8 })
    }
    return result
  },
}
