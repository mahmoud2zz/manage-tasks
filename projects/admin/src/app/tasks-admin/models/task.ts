import { User } from "./user";

export interface Task {
  id: number;
  userId: string;
  userName: string;
  title: string;
  description: string;
  status: string;
  createdAt: string;
  deadLine: string  | null;// ISO date string, ممكن تعمله Date لو حابب
  updatedAt: string | null;
  imageBase64?: string; 
}

