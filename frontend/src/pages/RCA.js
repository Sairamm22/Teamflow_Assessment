import { useEffect, useState } from "react";
import api from "../api/api";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function RCA() {

    const [rcaList, setRcaList] = useState([]);
    const [tasks, setTasks] = useState([]);

    const [form, setForm] = useState({
        task_id: "",
        problem_statement: "",
        root_cause: "",
        five_whys: "",
        corrective_action: "",
        preventive_action: "",
        created_by: localStorage.getItem("userId")
    });

    useEffect(() => {
        loadRCA();
        loadTasks();
    }, []);

    const loadRCA = async () => {
        try {
            const res = await api.get("/rca");
            setRcaList(res.data);
        } catch (err) {
            console.log(err);
            toast.error("Failed to load RCA data");
        }
    };

    const loadTasks = async () => {
        try {
            const res = await api.get("/tasks");
            setTasks(res.data);
        } catch (err) {
            console.log(err);
        }
    };

    const createRCA = async () => {
        try {
            await api.post("/rca", form);

            toast.success("RCA created successfully!");

            setForm({
                task_id: "",
                problem_statement: "",
                root_cause: "",
                five_whys: "",
                corrective_action: "",
                preventive_action: "",
                created_by: localStorage.getItem("userId")
            });

            loadRCA();

        } catch (err) {
            console.log(err);
            toast.error("Failed to create RCA");
        }
    };

    const deleteRCA = async (id) => {
        if (!window.confirm("Delete this RCA?")) return;

        try {
            await api.delete(`/rca/${id}`);
            toast.success("RCA deleted");
            loadRCA();
        } catch (err) {
            console.log(err);
            toast.error("Failed to delete RCA");
        }
    };

    return (
        <div className="dashboard-container">

            <Sidebar />

            <div className="dashboard-content">

                <Navbar />

                <h1>Root Cause Analysis (RCA)</h1>

                <div className="task-form">

                    {/* Task Dropdown */}
                    <select
                        value={form.task_id}
                        onChange={(e) =>
                            setForm({ ...form, task_id: e.target.value })
                        }
                    >
                        <option value="">Select Task</option>
                        {tasks.map((t) => (
                            <option key={t.id} value={t.id}>
                                {t.title}
                            </option>
                        ))}
                    </select>

                    <input
                        placeholder="Problem Statement"
                        value={form.problem_statement}
                        onChange={(e) =>
                            setForm({ ...form, problem_statement: e.target.value })
                        }
                    />

                    <input
                        placeholder="Root Cause"
                        value={form.root_cause}
                        onChange={(e) =>
                            setForm({ ...form, root_cause: e.target.value })
                        }
                    />

                    <input
                        placeholder="5 Whys Analysis"
                        value={form.five_whys}
                        onChange={(e) =>
                            setForm({ ...form, five_whys: e.target.value })
                        }
                    />

                    <input
                        placeholder="Corrective Action"
                        value={form.corrective_action}
                        onChange={(e) =>
                            setForm({ ...form, corrective_action: e.target.value })
                        }
                    />

                    <input
                        placeholder="Preventive Action"
                        value={form.preventive_action}
                        onChange={(e) =>
                            setForm({ ...form, preventive_action: e.target.value })
                        }
                    />

                    <button onClick={createRCA}>
                        Create RCA
                    </button>

                </div>

                <table>

                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Task</th>
                            <th>Problem</th>
                            <th>Root Cause</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {rcaList.map((item) => (
                            <tr key={item.id}>
                                <td>{item.id}</td>
                                <td>{item.task_id}</td>
                                <td>{item.problem_statement}</td>
                                <td>{item.root_cause}</td>
                                <td>
                                    <button onClick={() => deleteRCA(item.id)}>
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

export default RCA;