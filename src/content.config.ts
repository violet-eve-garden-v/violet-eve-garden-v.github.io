import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * 内容集合：所有正文内容以 Markdown 形式存放在 src/content/ 下。
 * 新增内容 = 新建一个 .md 文件，无需改动任何代码。
 */

const characters = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/characters' }),
  schema: z.object({
    name: z.string(), // 姓名
    alias: z.string().optional(), // 别称
    title: z.string().optional(), // 称号
    faction: z.string().default('罗德岛'), // 阵营
    race: z.string().optional(), // 种族
    affiliation: z.string().optional(), // 所属组织
    tags: z.array(z.string()).default([]), // 标签
    appearance: z.string().optional(), // 外貌特征（配色参考）
    image: z.string().optional(), // 官方立绘 / 素材路径（/images/characters/...）
    quote: z.string().optional(), // 一句台词
    order: z.number().default(99), // 排序权重
    draft: z.boolean().default(false), // 草稿不发布
    pubDate: z.coerce.date().optional(),
  }),
});

const articles = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    summary: z.string().default(''),
    category: z.string().default('杂谈'),
    tags: z.array(z.string()).default([]),
    pubDate: z.coerce.date(),
    updated: z.coerce.date().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { characters, articles };
