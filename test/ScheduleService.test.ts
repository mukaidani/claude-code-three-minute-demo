import { describe, expect, it } from "vitest";
import { FakeClock } from "../src/clock/Clock";
import { ValidationError } from "../src/domain/Schedule";
import { InMemoryScheduleRepository } from "../src/repositories/ScheduleRepository";
import { ScheduleService } from "../src/services/ScheduleService";

function createService() {
  const repository = new InMemoryScheduleRepository();
  const clock = new FakeClock(new Date("2026-05-06T10:00:00.000Z"));
  return new ScheduleService(repository, clock);
}

describe("ScheduleService", () => {
  it("creates a schedule when the input is valid", async () => {
    const service = createService();

    const schedule = await service.createSchedule({
      title: "明日のデモ準備",
      startAt: "2026-05-06T12:00:00.000Z",
      endAt: "2026-05-06T13:00:00.000Z"
    });

    expect(schedule.title).toBe("明日のデモ準備");
    expect(schedule.startAt).toBe("2026-05-06T12:00:00.000Z");
    expect(schedule.endAt).toBe("2026-05-06T13:00:00.000Z");
  });

  it("rejects schedules whose start time is in the past", async () => {
    const service = createService();

    await expect(
      service.createSchedule({
        title: "過去予定",
        startAt: "2026-05-06T09:59:00.000Z",
        endAt: "2026-05-06T11:00:00.000Z"
      })
    ).rejects.toThrow(ValidationError);
  });

  it("defaults endAt to one hour after startAt when endAt is omitted", async () => {
    const service = createService();

    const schedule = await service.createSchedule({
      title: "終了未入力",
      startAt: "2026-05-06T12:00:00.000Z"
    });

    expect(schedule.endAt).toBe("2026-05-06T13:00:00.000Z");
  });
});
