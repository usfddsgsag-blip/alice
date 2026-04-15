import express, { Request, Response } from "express";

const app = express();
app.use(express.json());

const port = Number(process.env.PORT) || 3000;

app.get("/", (_req: Request, res: Response) => {
  res.json({ status: "ok" });
});

app.post("/webhook", (req: Request, res: Response) => {
  const body = req.body;

  res.json({
    response: {
      text: "Навык работает",
      end_session: false
    },
    session: {
      session_id: body.session?.session_id,
      message_id: body.session?.message_id,
      user_id: body.session?.user_id
    },
    version: body.version ?? "1.0"
  });
});

app.listen(port, "0.0.0.0", () => {
  console.log(`Server started on port ${port}`);
});