import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, decimal } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  googleId: text("google_id").unique(),
  name: text("name"),
  picture: text("picture"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const healthData = pgTable("health_data", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  heartRate: integer("heart_rate"),
  steps: integer("steps"),
  sleepHours: decimal("sleep_hours", { precision: 4, scale: 2 }),
  emotionState: text("emotion_state"),
  stressLevel: integer("stress_level"),
  recordedAt: timestamp("recorded_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  email: true,
  googleId: true,
  name: true,
  picture: true,
});

export const insertHealthDataSchema = createInsertSchema(healthData).pick({
  userId: true,
  heartRate: true,
  steps: true,
  sleepHours: true,
  emotionState: true,
  stressLevel: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type HealthData = typeof healthData.$inferSelect;
export type InsertHealthData = z.infer<typeof insertHealthDataSchema>;
