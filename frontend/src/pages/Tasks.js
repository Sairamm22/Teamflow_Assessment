import { useEffect, useState } from "react";
import api from "../api/api";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import "../styles/Tasks.css";

import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Tasks() {

    const [tasks, setTasks] = useState([]);

    const [projects, setProjects] = useState([]);

    const [task, setTask] = useState({
        project_id: "",
        title: "",
        description: "",
        priority: "Medium",
        status: "Todo",
        due_date: ""
    });

    useEffect(() => {
        loadTasks();
        loadProjects();
    }, []);

    const loadTasks = async () => {
        try {
            const res = await api.get("/tasks");
            setTasks(res.data);
        } catch (err) {
            console.log(err);
            toast.error("Failed to load tasks");
        }
    };

    const loadProjects = async () => {
        try {
            const res = await api.get("/projects");
            setProjects(res.data);
        } catch (err) {
            console.log(err);
            toast.error("Failed to load projects");
        }
    };

    const createTask = async () => {

        try {

            await api.post("/tasks", task);

            toast.success("✅ Task created successfully!");

            setTask({
                project_id: "",
                title: "",
                description: "",
                priority: "Medium",
                status: "Todo",
                due_date: ""
            });

            loadTasks();

        } catch (err) {

            console.log(err);
            toast.error("❌ Failed to create task");

        }
    };

    const deleteTask = async (id) => {

        if (!window.confirm("Delete this task?")) return;

        try {

            await api.delete(`/tasks/${id}`);

            toast.success("🗑️ Task deleted successfully!");

            loadTasks();

        } catch (err) {

            console.log(err);
            toast.error("❌ Failed to delete task");

        }
    };

    return (
        <div className="dashboard-container">

            <Sidebar />

            <div className="dashboard-content">

                <Navbar />

                <h1>Task Management</h1>

                <div className="task-form">

                    <select
                        value={task.project_id}
                        onChange={(e) =>
                            setTask({ ...task, project_id: e.target.value })
                        }
                    >
                        <option value="">Select Project</option>

                        {projects.map((project) => (
                            <option
                                key={project.id}
                                value={project.id}
                            >
                                {project.project_name}
                            </option>
                        ))}
                    </select>

                    <input
                        placeholder="Task Title"
                        value={task.title}
                        onChange={(e) =>
                            setTask({ ...task, title: e.target.value })
                        }
                    />

                    <input
                        placeholder="Description"
                        value={task.description}
                        onChange={(e) =>
                            setTask({ ...task, description: e.target.value })
                        }
                    />

                    <select
                        value={task.priority}
                        onChange={(e) =>
                            setTask({ ...task, priority: e.target.value })
                        }
                    >
                        <option>Low</option>
                        <option>Medium</option>
                        <option>High</option>
                    </select>

                    <select
                        value={task.status}
                        onChange={(e) =>
                            setTask({ ...task, status: e.target.value })
                        }
                    >
                        <option>Todo</option>
                        <option>In Progress</option>
                        <option>Done</option>
                    </select>

                    <input
                        type="date"
                        value={task.due_date}
                        onChange={(e) =>
                            setTask({ ...task, due_date: e.target.value })
                        }
                    />

                    <button onClick={createTask}>
                        Create Task
                    </button>

                </div>

                <table>

                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Title</th>
                            <th>Priority</th>
                            <th>Status</th>
                            <th>Due Date</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>

                        {tasks.map((t) => (

                            <tr key={t.id}>

                                <td>{t.id}</td>
                                <td>{t.title}</td>
                                <td>{t.priority}</td>
                                <td>{t.status}</td>
                                <td>{t.due_date}</td>

                                <td>

                                    <button
                                        onClick={() => deleteTask(t.id)}
                                    >
                                        Delete
                                    </button>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </div>
    );

}

export default Tasks;