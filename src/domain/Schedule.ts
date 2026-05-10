export type Schedule = {
  id: string;
  title: string;
  startAt: string;
  endAt: string;
  createdAt: string;
};

export type CreateScheduleInput = {
  title: string;
  startAt: string;
  endAt?: string;
};

export class ValidationError extends Error {
  public readonly statusCode = 400;

  constructor(message: string) {
    super(message);
    this.name = "ValidationError";
  }
}
