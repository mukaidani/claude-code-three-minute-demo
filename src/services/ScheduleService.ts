import { Clock } from "../clock/Clock";
import { CreateScheduleInput, Schedule, ValidationError } from "../domain/Schedule";
import { ScheduleRepository } from "../repositories/ScheduleRepository";

export class ScheduleService {
  constructor(
    private readonly repository: ScheduleRepository,
    private readonly clock: Clock
  ) {}

  async listSchedules(): Promise<Schedule[]> {
    return this.repository.findAll();
  }

  async createSchedule(input: CreateScheduleInput): Promise<Schedule> {
    const title = input.title?.trim();
    if (!title) {
      throw new ValidationError("タイトルは必須です。");
    }

    const startAt = this.parseDate(input.startAt, "開始日時");
    const now = this.clock.now();

    if (startAt.getTime() < now.getTime()) {
      throw new ValidationError("過去日時の予定は登録できません。");
    }

    const endAt = input.endAt
      ? this.parseDate(input.endAt, "終了日時")
      : new Date(startAt.getTime() + 60 * 60 * 1000);

    if (endAt.getTime() <= startAt.getTime()) {
      throw new ValidationError("終了日時は開始日時より後にしてください。");
    }

    const schedule: Schedule = {
      id: this.createId(),
      title,
      startAt: startAt.toISOString(),
      endAt: endAt.toISOString(),
      createdAt: now.toISOString()
    };

    return this.repository.save(schedule);
  }

  private parseDate(value: string | undefined, label: string): Date {
    if (!value) {
      throw new ValidationError(`${label}は必須です。`);
    }

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      throw new ValidationError(`${label}の形式が不正です。`);
    }

    return date;
  }

  private createId(): string {
    return `sch_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  }
}
