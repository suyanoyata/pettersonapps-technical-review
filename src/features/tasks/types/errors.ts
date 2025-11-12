export class TaskNotFoundError extends Error {
  public readonly code = "NOT_FOUND";

  constructor(message: string) {
    super(message);

    this.name = "TaskNotFoundError";
  }
}

export class FormError extends Error {
  constructor(
    public path: string,
    message: string
  ) {
    super(message);

    this.name = "FormError";
  }
}
