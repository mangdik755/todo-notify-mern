import express from "express";
import {
  createTodo,
  deleteTodo,
  getTodos,
  toggleTodo,
} from "../controllers/todoController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, getTodos);
router.post("/", protect, createTodo);
router.put("/:id/toggle", protect, toggleTodo);
router.delete("/:id", protect, deleteTodo);

export default router;
