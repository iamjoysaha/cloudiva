import {
  pgTable,
  uuid,
  varchar,
  bigint,
  text,
  timestamp,
  integer,
  boolean,
} from "drizzle-orm/pg-core";
import { app_process } from "../../helpers/process.js";

export const plans = pgTable("plans", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  price: bigint("price", {
    mode: "number",
  }).notNull(),

  currency: varchar("currency", { length: 3 })
    .notNull()
    .default(app_process.currency.INR),
  type: varchar("type", { length: 50 })
    .notNull()
    .default(app_process.plan_types.free),

  // monthly, yearly, etc.
  billingInterval: varchar("billing_interval", {
    length: 20,
  }),

  // 1 month, 3 months, 1 year, etc.
  billingIntervalCount: integer("billing_interval_count").notNull().default(1),
  razorpayPlanId: varchar("razorpay_plan_id", {
    length: 225,
  }).unique(),

  isActive: boolean("is_active").notNull().default(true),

  createdAt: timestamp("created_at", {
    withTimezone: true,
    mode: "date",
  }).defaultNow(),

  updatedAt: timestamp("updated_at", {
    withTimezone: true,
    mode: "date",
  }).defaultNow(),
});
