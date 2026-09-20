import { type TodoEntity } from '../entities';

export interface TodoCompletionObserver {
  onCompleted(todo: TodoEntity): Promise<void>;
}