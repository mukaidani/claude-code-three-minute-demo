import { createApp } from "./app";

const port = Number(process.env.PORT ?? 3000);

createApp().listen(port, () => {
  console.log(`Schedule memo PoC is running: http://localhost:${port}`);
});
