

import { useEffect, useState } from "react";
import "./App.css";

const API = "http://localhost:5000/api/tasks";

function App() {
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState("");
    const [editId, setEditId] = useState(null);

    // READ
    const getTasks = async () => {
        try {
            const response = await fetch(API);
            const data = await response.json();
            setTasks(data);
        } catch (error) {
            console.log("Error:", error);
        }
    };

    useEffect(() => {
        getTasks();
    }, []);

    // CREATE and UPDATE
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!title.trim()) return;

        const url = editId ? `${API}/${editId}` : API;
        const method = editId ? "PUT" : "POST";

        try {
            const response = await fetch(url, {
                method,
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ title })
            });

            if (!response.ok) {
                throw new Error("Unable to save task");
            }

            setTitle("");
            setEditId(null);
            getTasks();
        } catch (error) {
            alert(error.message);
        }
    };

    // EDIT
    const handleEdit = (task) => {
        setTitle(task.title);
        setEditId(task._id);
    };

    // COMPLETE / INCOMPLETE
    const toggleTask = async (task) => {
        try {
            await fetch(`${API}/${task._id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    completed: !task.completed
                })
            });
            getTasks();
        } catch (error) {
            alert("Unable to update task");
        }
    };

    // DELETE
    const deleteTask = async (id) => {
        if (!window.confirm("Delete this task?")) return;

        try {
            await fetch(`${API}/${id}`, {
                method: "DELETE"
            });
            getTasks();
        } catch (error) {
            alert("Unable to delete task");
        }
    };

    return (
        <div className="app">
            <div className="todo-container">
                <h1>My To-Do List</h1>
                <p>Plan your day. Complete your goals.</p>

                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Enter your task..."
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />

                    <button type="submit">
                        {editId ? "Update" : "Add Task"}
                    </button>
                </form>

                <h3>My Tasks ({tasks.length})</h3>

                {tasks.length === 0 ? (
                    <p className="empty">No tasks yet. Add your first task!</p>
                ) : (
                    tasks.map((task) => (
                        <div className="task" key={task._id}>
                            <span
                                className={task.completed ? "completed" : ""}
                                onClick={() => toggleTask(task)}
                            >
                                <input
                                    type="checkbox"
                                    checked={task.completed}
                                    onChange={() => toggleTask(task)}
                                />
                                {task.title}
                            </span>

                            <div className="actions">
                                <button onClick={() => handleEdit(task)}>
                                    Edit
                                </button>

                                <button
                                    className="delete"
                                    onClick={() => deleteTask(task._id)}
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default App;
