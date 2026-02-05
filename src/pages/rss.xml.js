import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
  const articles = await getCollection('articles');
  
  return rss({
    title: 'KetoLife - Keto & Low Carb Articles',
    description: 'Expert guides, scientific insights, and practical tips for your keto journey.',
    site: context.site,
    items: articles
      .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf())
      .map((article) => ({
        title: article.data.title,
        description: article.data.description,
        pubDate: article.data.pubDate,
        author: article.data.author,
        link: `/articles/${article.slug}/`,
        categories: article.data.tags,
      })),
    customData: `<language>en-us</language>`,
  });
}