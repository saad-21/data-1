import { sqliteTable, integer, text } from 'drizzle-orm/sqlite-core';

export const blogPosts = sqliteTable('blog_posts', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  title: text('title').notNull(),
  description: text('description').notNull(),
  content: text('content').notNull(),
  category: text('category').notNull(),
  slug: text('slug').notNull().unique(),
  readTime: text('read_time'),
  published: integer('published', { mode: 'boolean' }).default(true),
  publishedDate: text('published_date'),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
});

export const consultations = sqliteTable('consultations', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  email: text('email').notNull(),
  level: text('level').notNull(),
  subject: text('subject').notNull(),
  needs: text('needs').notNull(),
  status: text('status').notNull().default('pending'),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
});

export const testimonials = sqliteTable('testimonials', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  title: text('title').notNull(),
  institution: text('institution').notNull(),
  content: text('content').notNull(),
  rating: integer('rating').notNull(),
  published: integer('published', { mode: 'boolean' }).default(true),
  createdAt: text('created_at').notNull(),
});