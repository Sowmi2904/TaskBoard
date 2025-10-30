const express = require('express');
const auth = require('../middleware/auth');
const Task = require('../models/Task');
const router = express.Router();

// POST /api/tasks
router.post('/', auth, async (req, res) => {
  try {
    const task = new Task({ userId: req.user.id, title: req.body.title });
    await task.save();
    res.json(task);
  } catch (err) { res.status(500).send('Server error'); }
});

// GET /api/tasks
router.get('/', auth, async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) { res.status(500).send('Server error'); }
});

// PUT /api/tasks/:id
router.put('/:id', auth, async (req, res) => {
  try {
    const { title, isCompleted } = req.body;
    let task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    if (task.userId.toString() !== req.user.id) return res.status(401).json({ message: 'Unauthorized' });

    task.title = title ?? task.title;
    if (typeof isCompleted === 'boolean') task.isCompleted = isCompleted;
    await task.save();
    res.json(task);
  } catch (err) { res.status(500).send('Server error'); }
});

// DELETE /api/tasks/:id
router.delete('/:id', auth, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    if (task.userId.toString() !== req.user.id) return res.status(401).json({ message: 'Unauthorized' });
    await task.remove();
    res.json({ message: 'Task removed' });
  } catch (err) { res.status(500).send('Server error'); }
});

module.exports = router;
