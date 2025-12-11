export interface Todo {
  id: string;
  title: string;
  description: string;
  dueDate: string | null;
  completed: boolean;
  order: number;
  createdAt: string;
}
