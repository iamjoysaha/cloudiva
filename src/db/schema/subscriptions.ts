import {
  pgTable,
  uuid,
  varchar,
  text,
  timestamp,
  boolean,
} from "drizzle-orm/pg-core";

import { plans } from "./plans.js";
import { users } from "./users.js";
import { app_process } from "../../helpers/process.js";

export const subscriptions = pgTable("subscriptions", {
  id: uuid("id").defaultRandom().primaryKey(),
  planId: uuid("plan_id")
    .notNull()
    .references(() => plans.id, {
      onDelete: "restrict",
    }),

  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, {
      onDelete: "restrict",
    }),

  razorpaySubscriptionId: varchar(
    "razorpay_subscription_id",
    { length: 225 },
  ).unique(),

  status: varchar("status", { length: 50 })
    .notNull()
    .default(app_process.subscription_status.created),
    
  startDate: timestamp("start_date", {
    withTimezone: true,
    mode: "date",
  }),

  endDate: timestamp("end_date", {
    withTimezone: true,
    mode: "date",
  }),

  cancelledAt: timestamp("cancelled_at", {
    withTimezone: true,
    mode: "date",
  }),

  is_plan_expired: boolean("is_plan_expired")
    .notNull()
    .default(false),

  createdAt: timestamp("created_at", {
    withTimezone: true,
    mode: "date",
  }).defaultNow(),

  updatedAt: timestamp("updated_at", {
    withTimezone: true,
    mode: "date",
  }).defaultNow(),
});