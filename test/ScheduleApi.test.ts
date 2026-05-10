import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app";
import { FakeClock } from "../src/clock/Clock";
import { InMemoryScheduleRepository } from "../src/repositories/ScheduleRepository";

function createTestApp() {
  return createApp({
    repository: new InMemoryScheduleRepository(),
    clock: new FakeClock(new Date("2026-05-06T10:00:00.000Z"))
  });
}

describe("Schedule API", () => {
  it("creates and lists schedules through the API", async () => {
    const app = createTestApp();

    const createResponse = await request(app)
      .post("/api/schedules")
      .send({
        title: "API経由の予定",
        startAt: "2026-05-06T12:00:00.000Z"
      })
      .expect(201);

    expect(createResponse.body.schedule.endAt).toBe("2026-05-06T13:00:00.000Z");

    const listResponse = await request(app).get("/api/schedules").expect(200);
    expect(listResponse.body.schedules).toHaveLength(1);
    expect(listResponse.body.schedules[0].title).toBe("API経由の予定");
  });

  it("returns 400 when the schedule starts in the past", async () => {
    const app = createTestApp();

    const response = await request(app)
      .post("/api/schedules")
      .send({
        title: "過去予定",
        startAt: "2026-05-06T09:59:00.000Z"
      })
      .expect(400);

    expect(response.body.error).toBe("過去日時の予定は登録できません。");
  });
});
