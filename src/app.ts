import express, { Request, Response, NextFunction } from "express";
import path from "node:path";
import { Clock, SystemClock } from "./clock/Clock";
import { ValidationError } from "./domain/Schedule";
import { InMemoryScheduleRepository, ScheduleRepository } from "./repositories/ScheduleRepository";
import { ScheduleService } from "./services/ScheduleService";

export type AppOptions = {
  repository?: ScheduleRepository;
  clock?: Clock;
};

export function createApp(options: AppOptions = {}) {
  const app = express();
  const repository = options.repository ?? new InMemoryScheduleRepository();
  const clock = options.clock ?? new SystemClock();
  const service = new ScheduleService(repository, clock);

  app.use(express.json());
  app.use(express.static(path.join(process.cwd(), "public")));

  app.get("/api/health", (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.get("/api/schedules", async (_req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({ schedules: await service.listSchedules() });
    } catch (error) {
      next(error);
    }
  });

  app.post("/api/schedules", async (req: Request, res: Response, next: NextFunction) => {
    try {
      const schedule = await service.createSchedule(req.body);
      res.status(201).json({ schedule });
    } catch (error) {
      next(error);
    }
  });

  app.use((error: unknown, _req: Request, res: Response, _next: NextFunction) => {
    if (error instanceof ValidationError) {
      res.status(error.statusCode).json({ error: error.message });
      return;
    }

    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  });

  return app;
}
