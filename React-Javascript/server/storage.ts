import { type User, type InsertUser, type HealthData, type InsertHealthData } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  getUserByGoogleId(googleId: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<User>): Promise<User | undefined>;
  getLatestHealthData(userId: string): Promise<HealthData | undefined>;
  createHealthData(data: InsertHealthData): Promise<HealthData>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private healthData: Map<string, HealthData[]>;

  constructor() {
    this.users = new Map();
    this.healthData = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.email === email,
    );
  }

  async getUserByGoogleId(googleId: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.googleId === googleId,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const createdAt = new Date();
    const user: User = { 
      id,
      email: insertUser.email,
      googleId: insertUser.googleId || null,
      name: insertUser.name || null,
      picture: insertUser.picture || null,
      createdAt
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    
    const updatedUser = { ...user, ...updates };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  async getLatestHealthData(userId: string): Promise<HealthData | undefined> {
    const userHealthData = this.healthData.get(userId);
    if (!userHealthData || userHealthData.length === 0) return undefined;
    return userHealthData[userHealthData.length - 1];
  }

  async createHealthData(insertData: InsertHealthData): Promise<HealthData> {
    const id = randomUUID();
    const recordedAt = new Date();
    const data: HealthData = {
      id,
      userId: insertData.userId,
      heartRate: insertData.heartRate || null,
      steps: insertData.steps || null,
      sleepHours: insertData.sleepHours || null,
      emotionState: insertData.emotionState || null,
      stressLevel: insertData.stressLevel || null,
      recordedAt,
    };
    
    const userHealthData = this.healthData.get(insertData.userId) || [];
    userHealthData.push(data);
    this.healthData.set(insertData.userId, userHealthData);
    return data;
  }
}

export const storage = new MemStorage();
