import { jsonb, pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';
import type { SiteContent } from '../shared/siteContent.ts';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(),
  email: text('email').notNull(),
  displayName: text('display_name'),
  role: text('role').notNull().default('viewer'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const siteContent = pgTable('site_content', {
  id: text('id').primaryKey(),
  payload: jsonb('payload').$type<SiteContent>().notNull(),
  updatedBy: text('updated_by'),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const siteImages = pgTable('site_images', {
  id: text('id').primaryKey(),
  slot: text('slot').notNull(),
  mimeType: text('mime_type').notNull(),
  dataBase64: text('data_base64').notNull(),
  originalName: text('original_name'),
  uploadedBy: text('uploaded_by'),
  createdAt: timestamp('created_at').defaultNow(),
});
