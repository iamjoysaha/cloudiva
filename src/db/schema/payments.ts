import {
  pgTable,
  uuid,
  varchar,
  bigint,
  text,
  jsonb,
  timestamp,
  index,
  unique,
  check,
} from "drizzle-orm/pg-core";

import { sql } from "drizzle-orm";
import { users } from "./users.js";
import { app_process } from "../../helpers/process.js";

export const payments = pgTable("payments",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    customerId: varchar("customer_id", {
      length: 225,
    }),
    sessionId: varchar("session_id", {
      length: 225,
    }),
    subscriptionId: varchar("subscription_id", {
      length: 225,
    }),
    paymentIntentId: varchar("payment_intent_id", {
      length: 225,
    }),
    paymentMethodId: varchar("payment_method_id", {
      length: 225,
    }),
    paymentMethodType: varchar("payment_method_type", {
      length: 50,
    }),
    invoice_id: varchar("invoice_id", {
      length: 225,
    }),
    invoice_url: text("invoice_url"),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, {
        onDelete: "restrict",
      }),
    amount: bigint("amount", {
      mode: "number",
    }).notNull(),
    currency: varchar("currency", { length: 3 }).notNull().default(app_process.currency.USD),
    refundedAmount: bigint("refunded_amount", {
      mode: "number",
    })
      .notNull()
      .default(0),
    status: varchar("status", { length: 50 })
      .notNull()
      .default(app_process.payments.pending),
    description: text("description"),
    paidAt: timestamp("paid_at", {
      withTimezone: true,
      mode: "date",
    }),
    metadata: jsonb("metadata").notNull().default({}),
    createdAt: timestamp("created_at", {
      withTimezone: true,
      mode: "date",
    })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", {
      withTimezone: true,
      mode: "date",
    })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    unique("uq_payment_invoice_id").on(table.invoice_id),
    index("idx_payments_user").on(table.userId),
    index("idx_payments_status").on(table.status, table.createdAt),
    check("chk_payment_amount", sql`${table.amount} > 0`),
    check(
      "chk_refunded_amount",
      sql`${table.refundedAmount} >= 0 AND ${table.refundedAmount} <= ${table.amount}`,
    ),
    check("chk_payment_currency", sql`${table.currency} ~ '^[A-Z]{3}$'`),
  ],
);
