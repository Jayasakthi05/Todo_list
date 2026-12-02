
const Task = require('../models/Task');

// 1. Add Task
const addTask = async (req, res) => {
    try {
        const { title, description } = req.body;

        const newTask = new Task({
            title,
            description
        });

        await newTask.save();

        res.status(201).json({
            message: "Task Added Successfully",
            task: newTask
        });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// 2. Get All Tasks
const getTasks = async (req, res) => {
    try {
        const tasks = await Task.find();

        res.status(200).json(tasks);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// 3. Get Single Task
const getTaskById = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task Not Found"
            });
        }

        res.status(200).json(task);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// 4. Update Task
const updateTask = async (req, res) => {
    try {
        const { title, description, completed } = req.body;

        const updatedTask = await Task.findByIdAndUpdate(
            req.params.id,
            { title, description, completed },
            { new: true, runValidators: true }
        );

        if (!updatedTask) {
            return res.status(404).json({
                message: "Task Not Found"
            });
        }

        res.status(200).json({
            message: "Task Updated Successfully",
            task: updatedTask
        });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// 5. Delete Task
const deleteTask = async (req, res) => {
    try {
        const deletedTask = await Task.findByIdAndDelete(req.params.id);

        if (!deletedTask) {
            return res.status(404).json({
                message: "Task Not Found"
            });
        }

        res.status(200).json({
            message: "Task Deleted Successfully"
        });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// Export all functions
module.exports = {
    addTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask
};
