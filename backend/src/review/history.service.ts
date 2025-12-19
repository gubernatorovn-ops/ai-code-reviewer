import { Injectable, Logger } from '@nestjs/common';
import * as Database from 'better-sqlite3';
import * as path from 'path';
import * as fs from 'fs';

export interface HistoryItem {
  id: number;
  user_id: number;
  code: string;
  language: string;
  score: number;
  summary: string;
  created_at: string;
}

@Injectable()
export class HistoryService {
  private readonly logger = new Logger(HistoryService.name);
  private db: Database.Database;

  constructor() {
    const dataDir = path.join(process.cwd(), 'data');
    const dbPath = path.join(dataDir, 'history.db');

    // Создаем директорию data, если её нет
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    this.db = new Database(dbPath);
    this.initDatabase();
  }

  private initDatabase() {
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS history (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        code TEXT NOT NULL,
        language TEXT NOT NULL,
        score INTEGER NOT NULL,
        summary TEXT NOT NULL,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP
      )
    `);
    this.db.exec(`
      CREATE INDEX IF NOT EXISTS idx_history_user_id ON history(user_id)
    `);
    this.logger.log('History database initialized');
  }

  addToHistory(userId: number, item: { code: string; language: string; score: number; summary: string }): HistoryItem {
    const stmt = this.db.prepare(
      'INSERT INTO history (user_id, code, language, score, summary) VALUES (?, ?, ?, ?, ?)'
    );
    const result = stmt.run(userId, item.code, item.language, item.score, item.summary);

    const selectStmt = this.db.prepare('SELECT * FROM history WHERE id = ?');
    const newItem = selectStmt.get(result.lastInsertRowid) as HistoryItem;

    this.logger.log(`Added to history for user ${userId}`);
    return newItem;
  }

  getHistory(userId: number): HistoryItem[] {
    const stmt = this.db.prepare(
      'SELECT * FROM history WHERE user_id = ? ORDER BY created_at DESC LIMIT 50'
    );
    return stmt.all(userId) as HistoryItem[];
  }

  deleteFromHistory(userId: number, id: number): boolean {
    const stmt = this.db.prepare('DELETE FROM history WHERE id = ? AND user_id = ?');
    const result = stmt.run(id, userId);
    return result.changes > 0;
  }

  clearHistory(userId: number): void {
    const stmt = this.db.prepare('DELETE FROM history WHERE user_id = ?');
    stmt.run(userId);
    this.logger.log(`Cleared history for user ${userId}`);
  }
}
