import { Injectable, Logger } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import * as Database from 'better-sqlite3';
import * as path from 'path';
import * as fs from 'fs';

export interface User {
  id: number;
  email: string;
  password: string;
  name: string;
  created_at: string;
}

export interface UserWithoutPassword {
  id: number;
  email: string;
  name: string;
  created_at: string;
}

@Injectable()
export class UserService {
  private readonly logger = new Logger(UserService.name);
  private db: Database.Database;

  constructor() {
    const dataDir = path.join(process.cwd(), 'data');
    const dbPath = path.join(dataDir, 'users.db');

    // Создаем директорию data, если её нет
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    this.db = new Database(dbPath);
    this.initDatabase();
  }

  private initDatabase() {
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        name TEXT NOT NULL,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP
      )
    `);
    this.logger.log('User database initialized');
  }

  async create(email: string, password: string, name: string): Promise<UserWithoutPassword> {
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const stmt = this.db.prepare(
      'INSERT INTO users (email, password, name) VALUES (?, ?, ?)'
    );
    
    const result = stmt.run(email, hashedPassword, name);
    
    return this.findById(result.lastInsertRowid as number);
  }

  findByEmail(email: string): User | undefined {
    const stmt = this.db.prepare('SELECT * FROM users WHERE email = ?');
    return stmt.get(email) as User | undefined;
  }

  findById(id: number): UserWithoutPassword | undefined {
    const stmt = this.db.prepare('SELECT id, email, name, created_at FROM users WHERE id = ?');
    return stmt.get(id) as UserWithoutPassword | undefined;
  }

  async validatePassword(user: User, password: string): Promise<boolean> {
    return bcrypt.compare(password, user.password);
  }

  removePassword(user: User): UserWithoutPassword {
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  getAllUsers(): UserWithoutPassword[] {
    const stmt = this.db.prepare('SELECT id, email, name, created_at FROM users ORDER BY created_at DESC');
    return stmt.all() as UserWithoutPassword[];
  }
}
