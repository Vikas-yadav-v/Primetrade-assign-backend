import Task from "../db/schema/Task.js";
import { taskSchema } from "../utils/validators/task.validator.js";

export const createTask = async (req, res) => {
  const parsed = taskSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error);

  const task = await Task.create({
    user: req.user.id,
    ...parsed.data
  });

  res.json(task);
};

export const getTasks = async (req, res) => {
  const { search = "", status = "" } = req.query;

  const query = {
    user: req.user.id,
    title: { $regex: search, $options: "i" }
  };

  if (status) query.status = status;

  const tasks = await Task.find(query).sort({ createdAt: -1 });
  res.json(tasks);
};

export const updateTask = async (req, res) => {
  const parsed = taskSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error);

  const task = await Task.findOneAndUpdate(
    { _id: req.params.id, user: req.user.id },
    parsed.data,
    { new: true }
  );

  res.json(task);
};

export const deleteTask = async (req, res) => {
  await Task.findOneAndDelete({ _id: req.params.id, user: req.user.id });
  res.json({ message: "Task deleted" });
};
