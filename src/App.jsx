
import { useState, useEffect } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';

function App() {

    const [tasks, setTasks] = useState([]);

    // 1. Get all tasks
    useEffect(() => {

        fetch('http://localhost:3000/api/tasks')
            .then(res => res.json())
            .then(data => {
                setTasks(data);
            })
            .catch(err => console.log(err));

    }, []);


    // 2. Add new task
    function addTask(newTask) {

        fetch('http://localhost:3000/api/tasks', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newTask)
        })
        .then(res => res.json())
        .then(data => {
            setTasks(prevTasks => [...prevTasks, data.task]);
        })
        .catch(err => console.log(err));

    }


    // 3. Update task
    function updateTask(id, updatedTask) {

        fetch(`http://localhost:3000/api/tasks/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updatedTask)
        })
        .then(res => res.json())
        .then(data => {
            setTasks(prevTasks =>
                prevTasks.map(task =>
                    task._id === id ? data.task : task
                )
            );
        })
        .catch(err => console.log(err));

    }



function deleteTask(id) {

    fetch(`http://localhost:3000/api/tasks/${id}`, {
        method: 'DELETE'
    })
    .then(res => res.json())
    .then(data => {
        setTasks(prevTasks =>
            prevTasks.filter(task => task._id !== id)
        );
    })
    .catch(err => console.log(err));

}


function updateStatus(id, updatedTask) {

    fetch(`http://localhost:3000/api/tasks/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(updatedTask)
    })
    .then(res => res.json())
    .then(data => {
        setTasks(prevTasks =>
            prevTasks.map(task =>
                task._id === id ? data.task : task
            )
        );
    })
    .catch(err => console.log(err));

}



    return (
        <div>

            <h1>Todo List Application</h1>

            <TodoForm onAddTask={addTask} />

            <h2>My Tasks</h2>

            <TodoList
            tasks={tasks}
            onEditTask={updateTask}
            onDeleteTask={deleteTask}
            onUpdateStatus={updateStatus}
           />

        </div>
    );
}

export default App;
