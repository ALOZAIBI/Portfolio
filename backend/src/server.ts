import express from "express";

const app = express();

// Placeholder route to prove the server runs; replaced by the /pages routes in a later step.
app.get("/", (req, res) => {
  res.json({ ok: true });
});

// The hosting platform sets PORT; locally we fall back to 3000.
const port = Number(process.env.PORT ?? 3000);

app.listen(port, () => {
  console.log(`Backend listening on http://localhost:${port}`);
});
