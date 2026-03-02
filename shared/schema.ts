import { pgTable, text, serial, integer, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const gameSessions = pgTable("game_sessions", {
  id: serial("id").primaryKey(),
  playerName: text("player_name").notNull(),
  health: integer("health").notNull().default(100),
  energy: integer("energy").notNull().default(100),
  inspiration: integer("inspiration").notNull().default(0),
  literaryGlory: integer("literary_glory").notNull().default(0),
  currentCanto: integer("current_canto").notNull().default(1),
  phase: text("phase").notNull().default("day"), // 'day', 'night', 'epic'
  isGameOver: boolean("is_game_over").notNull().default(false),
  lastMessage: text("last_message"),
  hasConsultedBook: boolean("has_consulted_book").notNull().default(false),
});

export const insertGameSessionSchema = createInsertSchema(gameSessions).omit({ 
  id: true, 
  isGameOver: true,
  lastMessage: true 
});

export type GameSession = typeof gameSessions.$inferSelect;
export type InsertGameSession = z.infer<typeof insertGameSessionSchema>;

// API Types
export type CreateGameRequest = {
  playerName: string;
};

export type GameActionRequest = {
  actionId: string;
};

export type WritingAttemptRequest = {
  selectedOptionId: number;
};

export type CombatActionRequest = {
  actionType: "attack" | "defend" | "persuade";
};

export type GameStateResponse = GameSession & {
  availableActions?: GameAction[];
  writingOptions?: WritingOption[];
  combatState?: CombatState;
};

// Transient types (not in DB)
export type GameAction = {
  id: string;
  label: string;
  description: string;
  cost?: { energy?: number; health?: number };
};

export type WritingOption = {
  id: number;
  text: string;
};

export type CombatState = {
  enemyName: string;
  enemyHealth: number;
  description: string;
};
