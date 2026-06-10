import {
  pgTable,
  uuid,
  text,
  timestamp,
  boolean,
  varchar,
  integer,
  pgSchema,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

// Schema personalizado para Imperio Royale
const imperioRoyaleSchema = pgSchema("imperio_royale");

// ============================================
// TABLA: users
// Usuarios del sistema con roles
// ============================================
export const users = imperioRoyaleSchema.table("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  username: varchar("username", { length: 50 }).notNull().unique(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  isAdmin: boolean("is_admin").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// ============================================
// TABLA: news
// Noticias del blog
// ============================================
export const news = imperioRoyaleSchema.table("news", {
  id: uuid("id").defaultRandom().primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description").notNull(),
  image: text("image").notNull(),
  category: varchar("category", { length: 100 }).notNull(),
  content: text("content").notNull(), // HTML del editor Quill
  duration: varchar("duration", { length: 20 }).default("5 min").notNull(),
  featured: boolean("featured").default(false).notNull(),
  authorId: uuid("author_id").references(() => users.id, { onDelete: "set null" }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// ============================================
// TABLA: guides
// Guías del blog
// ============================================
export const guides = imperioRoyaleSchema.table("guides", {
  id: uuid("id").defaultRandom().primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description").notNull(),
  image: text("image").notNull(),
  difficulty: varchar("difficulty", { length: 50 }).default("Intermedio").notNull(),
  keyPoints: text("key_points").notNull(), // JSON array de conceptos clave
  tips: text("tips").notNull(), // JSON array de consejos
  duration: varchar("duration", { length: 20 }).default("10 min").notNull(),
  stepsCount: integer("steps_count").default(3).notNull(), // Cantidad de pasos
  authorId: uuid("author_id").references(() => users.id, { onDelete: "set null" }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// ============================================
// TABLA: rewards
// Recompensas y códigos promocionales
// ============================================
export const rewards = imperioRoyaleSchema.table("rewards", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  type: varchar("type", { length: 100 }).notNull(), // Ej: "Gemas", "Cofre", "Oro", etc.
  image: text("image").notNull(),
  qrImage: text("qr_image"), // URL de la imagen QR (opcional)
  manualCode: text("manual_code"), // Código manual (opcional)
  link: text("link"), // Link de redención (opcional)
  expirationDate: timestamp("expiration_date").notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// ============================================
// RELATIONS
// ============================================
export const usersRelations = relations(users, ({ many }) => ({
  news: many(news),
  guides: many(guides),
}));

export const newsRelations = relations(news, ({ one }) => ({
  author: one(users, {
    fields: [news.authorId],
    references: [users.id],
  }),
}));

export const guidesRelations = relations(guides, ({ one }) => ({
  author: one(users, {
    fields: [guides.authorId],
    references: [users.id],
  }),
}));

// Types para TypeScript
export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;

export type News = typeof news.$inferSelect;
export type NewNews = typeof news.$inferInsert;

export type Guide = typeof guides.$inferSelect;
export type NewGuide = typeof guides.$inferInsert;

export type Reward = typeof rewards.$inferSelect;
export type NewReward = typeof rewards.$inferInsert;
