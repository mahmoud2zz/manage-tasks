export interface TaskResponseModel {
    id: number;
    userId: string;
    userName?: string;
    title: string;
    description: string;
    deadLine: string;  
    status: string;
    createdAt: string;
    updatedAt: string;
    imageBase64?: string | null;
  }
  