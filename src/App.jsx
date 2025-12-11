import { useState, useEffect } from "react";
import TaskForm from "./main/tasks/TaskForm.jsx";
import TaskList from "./main/tasks/TaskList.jsx";
import Theme from "./main/theme/Theme.jsx";

export default function App() {
    const [tasks, setTasks] = useState(() => {
        const saved = localStorage.getItem("tasks");
        return saved ? JSON.parse(saved) : [];
    });

    const [filtered, setFiltered] = useState([]);

    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }, [tasks]);

    function addTask(task) {
        const newTask = {
            ...task,
            id: Date.now(),
            done: false
        };
        setTasks([...tasks, newTask]);
    }

    function toggleDone(id) {
        setTasks(
            tasks.map(t => {
                if (t.id === id) {
                    return { ...t, done: !t.done };
                }
                return t;
            })
        );
    }

    function removeTask(id) {
        setTasks(tasks.filter(t => t.id !== id));
    }

    function filterByTag(tag) {
        const clean = tag.trim();
        if (clean === "") {
            setFiltered([]);
            return;
        }
        const list = tasks.filter(t => t.tags && t.tags.includes(clean));
        setFiltered(list);
    }

    const shown = filtered.length > 0 ? filtered : tasks;

    return (
        <div className="app-wrapper">
            <Theme />
            <h1 className="title">Task Manager</h1>

            <TaskForm addTask={addTask} filterByTag={filterByTag} />

            <TaskList
                tasks={shown}
                toggleDone={toggleDone}
                removeTask={removeTask}
            />
        </div>
    );
}
