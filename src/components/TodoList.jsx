
function TodoList({ tasks, onEditTask, onDeleteTask, onUpdateStatus }) {

    function handleEdit(task) {
        const newTitle = prompt("Enter new task title", task.title);

        if (newTitle === null || newTitle.trim() === "") return;

        const newDescription = prompt("Enter new description", task.description);

        if (newDescription === null || newDescription.trim() === "") return;

        onEditTask(task._id, {
            title: newTitle,
            description: newDescription,
            completed: task.completed
        });
    }

    function handleStatus(task) {
        onUpdateStatus(task._id, {
            title: task.title,
            description: task.description,
            completed: !task.completed
        });
    }

    return (
        <div className="task-list">

            {tasks.map(task => (
                <div className="task-card" key={task._id}>

                    <h3>{task.title}</h3>

                    <p>{task.description}</p>

                    <p>
                        {task.completed ? "Completed" : "Pending"}
                    </p>

                    <button
                        className="edit-btn"
                        onClick={() => handleEdit(task)}
                    >
                        Edit
                    </button>

                    <button
                        className="delete-btn"
                        onClick={() => onDeleteTask(task._id)}
                    >
                        Delete
                    </button>

                    <button
                        className="status-btn"
                        onClick={() => handleStatus(task)}
                    >
                        {task.completed ? "Mark Pending" : "Mark Completed"}
                    </button>

                </div>
            ))}

        </div>
    );
}

export default TodoList;
