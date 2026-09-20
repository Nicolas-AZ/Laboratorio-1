import { type TodoEntity } from '../entities';
import { type TodoCompletionObserver } from './todo-completion.observer';

export class TodoCompletionLogger implements TodoCompletionObserver {
  async onCompleted(todo: TodoEntity): Promise<void> {
    console.log(`[OBSERVER] TODO ${todo.id} completado: ${todo.text}`);
  }
}