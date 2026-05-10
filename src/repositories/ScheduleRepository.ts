import { Schedule } from "../domain/Schedule";

export interface ScheduleRepository {
  findAll(): Promise<Schedule[]>;
  save(schedule: Schedule): Promise<Schedule>;
  clear(): Promise<void>;
}

export class InMemoryScheduleRepository implements ScheduleRepository {
  private schedules: Schedule[] = [];

  async findAll(): Promise<Schedule[]> {
    return [...this.schedules].sort((a, b) => a.startAt.localeCompare(b.startAt));
  }

  async save(schedule: Schedule): Promise<Schedule> {
    this.schedules.push(schedule);
    return schedule;
  }

  async clear(): Promise<void> {
    this.schedules = [];
  }
}
