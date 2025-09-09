import { Task } from "./task";

export interface User {
     id: string;
  fullName: string;
  userName: string;
  email: string;
  tasks: Task[];
  }
  