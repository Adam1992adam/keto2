import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
  const recipes = await getCollection('recipes');
  
  return rss({
    title: 'KetoLife - Keto & Low Carb Recipes',
    description: 'Delicious keto and low-carb recipes with detailed nutritional information.',
    site: context.site,
    items: recipes
      .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf())
      .map((recipe) => ({
        title: recipe.data.title,
        description: recipe.data.description,
        pubDate: recipe.data.pubDate,
        link: `/recipes/${recipe.slug}/`,
        categories: [recipe.data.category, ...recipe.data.tags],
        customData: `
          <prepTime>${recipe.data.prepTime}</prepTime>
          <cookTime>${recipe.data.cookTime}</cookTime>
          <servings>${recipe.data.servings}</servings>
          <calories>${recipe.data.nutrition.calories}</calories>
          <protein>${recipe.data.nutrition.protein}g</protein>
          <carbs>${recipe.data.nutrition.carbs}g</carbs>
          <fat>${recipe.data.nutrition.fat}g</fat>
        `,
      })),
    customData: `<language>en-us</language>`,
  });
}