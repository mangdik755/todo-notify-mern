import Todo from "../models/Todo.js";
import Notification from "../models/Notification.js";
import { io } from "../server.js";

export const createTodo = async (req, res) => {
  try {
    const { title, dueDate } = req.body;

    const todo = await Todo.create({
      user: req.user._id,
      title,
      dueDate: dueDate || null,
    });

    const notif = await Notification.create({
      user: req.user._id,
      message: `New task added: ${title}`,
      type: "todo",
    });

    console.log("EMIT NOTIF:", notif.message);

    io.to(req.user._id.toString()).emit("notification", notif.toObject());

    res.status(201).json(todo);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getTodos = async (req, res) => {
  try {
    const todos = await Todo.find({ user: req.user._id }).sort({
      createdAt: -1,
    });

    res.json(todos);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const toggleTodo = async (req, res) => {
  try {
    const todo = await Todo.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    todo.completed = !todo.completed;
    await todo.save();

    const notif = await Notification.create({
      user: req.user._id,
      message: todo.completed
        ? `Task completed: ${todo.title}`
        : `Task reopened: ${todo.title}`,
      type: "todo",
    });

    console.log("EMIT NOTIF:", notif.message);

    io.to(req.user._id.toString()).emit("notification", notif.toObject());

    res.json(todo);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteTodo = async (req, res) => {
  try {
    const todo = await Todo.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    await Todo.deleteOne({ _id: todo._id });

    const notif = await Notification.create({
      user: req.user._id,
      message: `Task deleted: ${todo.title}`,
      type: "todo",
    });

    console.log("EMIT NOTIF:", notif.message);

    io.to(req.user._id.toString()).emit("notification", notif.toObject());

    res.json({ message: "Todo deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
