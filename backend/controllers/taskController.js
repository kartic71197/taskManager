import Task from '../models/Task.js';

async function getTaskList(req, res) {
    try {
        const tasks = await Task.find();
        res.status(200).json(tasks);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}


async function addTask(req, res) {
    try {
        const { title, description, deadline } = req.body;
        if (!title || !description || !deadline) {
            return res.status(400).json({ message: 'title, description, and deadline are required' });
        }
        const task = await Task.create(req.body);
        res.status(201).json(task);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
}



async function deleteTask(req, res) {
    try {
        const deleted = await Task.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ message: 'Task not found' });
        res.status(200).json({ message: 'Task deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}

async function updateTask(req, res) {
    try {
        const { title, description, deadline } = req.body;
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            { title, description, deadline },
            { new: true, runValidators: true }
        );
        if (!task) return res.status(404).json({ message: 'Task not found' });
        res.status(200).json(task);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
}

async function updateStatus(req, res) {
    try {
        const { status } = req.body;
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        );
        if (!task) return res.status(404).json({ message: 'Task not found' });
        res.status(200).json(task);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
}


export { addTask, getTaskList, deleteTask, updateTask, updateStatus };