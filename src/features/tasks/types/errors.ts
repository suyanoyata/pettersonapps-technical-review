export class TaskNotFoundError extends Error {
  public readonly code = "NOT_FOUND";

  constructor(message: string) {
    super(message);

    this.name = "TaskNotFoundError";
  }
}
