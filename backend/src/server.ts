// What: Entry point that starts the backend web server.
// How: Creates an Express app, mounts the page routes under /pages, and listens on PORT (default 3000).

import express from "express";
import { pagesRouter } from "./routes/pages.ts";

const app = express();

// Every route in pagesRouter is served under /pages (its "/" becomes "/pages").
app.use("/pages", pagesRouter);

// The hosting platform sets PORT; locally we fall back to 3000.
const port = Number(process.env.PORT ?? 3000);

app.listen(port, () => {
  console.log(`Backend listening on http://localhost:${port}`);
});
