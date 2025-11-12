export class FormError extends Error {
  constructor(
    public path: string,
    message: string
  ) {
    super(message);

    this.name = "FormError";
  }
}
