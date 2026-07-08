import { useEffect, useState } from "react";
import api from "../api/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "../styles/Dashboard.css";

function Analytics() {

    const [analytics, setAnalytics] = useState({
        totalProjects: 0,
        totalTasks: 0,
        completedTasks: 0,
        pendingTasks: 0
    });

    useEffect(() => {
        loadAnalytics();
    }, []);

    const loadAnalytics = async () => {

        try {

            const res = await api.get("/analytics");

            setAnalytics(res.data);

        } catch (err) {

            console.log(err);

        }

    };

    return (

        <div className="dashboard-container">

            <Sidebar />

            <div className="dashboard-content">

                <Navbar />

                <h1>Analytics Dashboard</h1>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(4,1fr)",
                        gap: "20px",
                        marginTop: "30px"
                    }}
                >

                    <div className="card">
                        <h3>Total Projects</h3>
                        <h1>{analytics.totalProjects}</h1>
                    </div>

                    <div className="card">
                        <h3>Total Tasks</h3>
                        <h1>{analytics.totalTasks}</h1>
                    </div>

                    <div className="card">
                        <h3>Completed Tasks</h3>
                        <h1>{analytics.completedTasks}</h1>
                    </div>

                    <div className="card">
                        <h3>Pending Tasks</h3>
                        <h1>{analytics.pendingTasks}</h1>
                    </div>

                </div>

            </div>

        </div>

    );

}

export default Analytics;