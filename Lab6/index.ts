import mongoose from "mongoose";
import { v4 as uuidv4 } from "uuid";

const todoSchema = new mongoose.Schema(
  {
    _id: String,
    title: String,
    description: String,
    completed: { type: Boolean, default: false },
    due: Date,
  },
  { collection: "todos" },
);
const TodoModel = mongoose.model("Lab6TodoModel", todoSchema);

export default function Lab6(app) {
  app.get("/lab6/status", (_req, res) => {
    const hasEnv = Boolean(process.env.DATABASE_CONNECTION_STRING);
    const connected = mongoose.connection.readyState === 1;
    res.json({
      status: "ok",
      mongo: connected && hasEnv,
      readyState: mongoose.connection.readyState,
      note: hasEnv
        ? undefined
        : "DATABASE_CONNECTION_STRING is not set (using local fallback)",
    });
  });

  app.get("/lab6/todos", async (req, res) => {
    const { completed } = req.query;
    const filter: Record<string, unknown> = {};
    if (completed === "true" || completed === "false") {
      filter.completed = completed === "true";
    }
    res.json(await TodoModel.find(filter));
  });

  app.get("/lab6/todos/:id", async (req, res) => {
    const todo = await TodoModel.findById(req.params.id);
    if (!todo) {
      res.status(404).json({ message: "Todo not found" });
      return;
    }
    res.json(todo);
  });

  app.post("/lab6/todos", async (req, res) => {
    const created = await TodoModel.create({
      completed: false,
      ...req.body,
      _id: uuidv4(),
    });
    res.json(created);
  });

  app.put("/lab6/todos/:id", async (req, res) => {
    const { _id, ...updates } = req.body;
    await TodoModel.updateOne({ _id: req.params.id }, { $set: updates });
    res.json(await TodoModel.findById(req.params.id));
  });

  app.delete("/lab6/todos/:id", async (req, res) => {
    const status = await TodoModel.deleteOne({ _id: req.params.id });
    res.json(status);
  });
}
