
import { useState } from 'react';

function TodoForm({ onAddTask }) {

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');

    function handleSubmit(e) {
        e.preventDefault();

        if (!title || !description) {
            alert("Please fill all fields");
            return;
        }

        onAddTask({
            title,
            description
        });

        setTitle('');
        setDescription('');
    }

    return (
        <form onSubmit={handleSubmit}>

            <input
                type="text"
                placeholder="Enter task title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
                placeholder="Enter task description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
            />

            <button type="submit">Add Task</button>

        </form>
    );
}

export default TodoForm;
