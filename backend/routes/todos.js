import express from 'express';
import { body } from 'express-validator';
import * as todoController from '../controllers/todoController.js';
import auth from '../middleware/auth.js';

const router = express.Router();

// All routes are protected
router.use(auth);

// @route   GET /api/todos
// @desc    Get all todos for logged in user
// @access  Private
router.get('/', todoController.getTodos);

// @route   GET /api/todos/:id
// @desc    Get a single todo
// @access  Private
router.get('/:id', todoController.getTodoById);

// @route   POST /api/todos
// @desc    Create a new todo
// @access  Private
router.post(
  '/',
  [
    body('title', 'Title is required').notEmpty().trim()
  ],
  todoController.createTodo
);

// @route   PUT /api/todos/:id
// @desc    Update a todo
// @access  Private
router.put('/:id', todoController.updateTodo);

// @route   DELETE /api/todos/:id
// @desc    Delete a todo
// @access  Private
router.delete('/:id', todoController.deleteTodo);

export default router;
