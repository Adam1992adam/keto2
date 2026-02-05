import { defineCollection, z } from 'astro:content';

const articles = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.date(),
    author: z.string().default('Keto Expert'),
    image: z.string().optional(),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
  }),
});

const recipes = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.date(),
    author: z.string().default('Keto Chef'),
    image: z.string().optional(),
    prepTime: z.string(),
    cookTime: z.string(),
    totalTime: z.string(),
    servings: z.number(),
    difficulty: z.enum(['Easy', 'Medium', 'Hard']),
    category: z.enum(['Breakfast', 'Lunch', 'Dinner', 'Snack', 'Dessert']),
    tags: z.array(z.string()).default([]),
    nutrition: z.object({
      calories: z.number(),
      protein: z.number(),
      carbs: z.number(),
      fat: z.number(),
      fiber: z.number().optional(),
    }),
    featured: z.boolean().default(false),
  }),
});

export const collections = {
  articles,
  recipes,
};