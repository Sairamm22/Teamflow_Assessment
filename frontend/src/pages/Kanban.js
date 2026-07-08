import { useEffect, useState } from "react";
import api from "../api/api";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { toast } from "react-toastify";
import "../styles/Kanban.css";

function Kanban() {

    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        loadTasks();
    }, []);

    const loadTasks = async () => {

        try {

            const res = await api.get("/tasks");

            setTasks(res.data);

        } catch (err) {

            console.log(err);

            toast.error("Unable to load tasks");

        }

    };

    const updateStatus = async (id, status) => {

        try {

            await api.put(`/tasks/${id}`, {
                status: status
            });

            toast.success("Task updated");

            loadTasks();

        } catch (err) {

            console.log(err);

            toast.error("Failed to update task");

        }

    };

    const renderColumn = (status) => {

        const filtered = tasks.filter(
            (task) => (task.status || "").toLowerCase() === status.toLowerCase()
        );

        return (

            <div className="kanban-column">

                <h2>{status}</h2>

                {filtered.length === 0 ? (

                    <p>No Tasks</p>

                ) : (

                    filtered.map((task) => (

                        <div
                            className="kanban-card"
                            key={task.id}
                        >

                            <h3>{task.title}</h3>

                            <p>{task.description}</p>

                            <p>
                                <strong>Priority:</strong> {task.priority}
                            </p>

                            <p>
                                <strong>Due:</strong> {task.due_date}
                            </p>

                            <select
                                value={task.status}
                                onChange={(e) =>
                                    updateStatus(task.id, e.target.value)
                                }
                            >
                                <option value="Todo">Todo</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Done">Done</option>
                            </select>

                        </div>

                    ))

                )}

            </div>

        );

    };

    return (

        <div className="dashboard-container">

            <Sidebar />

            <div className="dashboard-content">

                <Navbar />

                <h1>Kanban Board</h1>

                <div className="kanban-board">

                    {renderColumn("Todo")}

                    {renderColumn("In Progress")}

                    {renderColumn("Done")}

                </div>

            </div>

        </div>

    );

}

export default Kanban;