import { useEffect, useState } from "react";
import api from "../api/api";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import "../styles/Projects.css";

function Projects() {

    const [projects, setProjects] = useState([]);

    const [name, setName] = useState("");

    const [description, setDescription] = useState("");
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("");

    useEffect(() => {

        getProjects();

    }, []);

    const getProjects = async () => {

        try {

            const response = await api.get("/projects");

            setProjects(response.data);

        } catch (err) {

            console.log(err);

        }

    };
    const searchProjects = async () => {

    const res = await api.get(
        `/projects/search?search=${search}&status=${status}`
    );

    setProjects(res.data);

};
    const createProject = async () => {

    try {

        await api.post("/projects", {

            project_name: name,
            description: description,
            start_date: null,
            end_date: null,
            status: "Active",
            priority: "Medium",
            created_by: 1   // Replace with logged-in user's ID later

        });

        setName("");
        setDescription("");

        getProjects();

    } catch (err) {

        console.log(err);

    }

};

    const deleteProject = async (id) => {

        if (!window.confirm("Delete this project?")) return;

        await api.delete(`/projects/${id}`);

        getProjects();

    };

    return (

        <div className="dashboard-container">

            <Sidebar />

            <div className="dashboard-content">

                <Navbar />

                <h1>Projects</h1>

                <div className="project-form">

                    <input
                        placeholder="Project Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />

                    <input
                        placeholder="Description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />

                    <button onClick={createProject}>
                        Create Project
                    </button>

                </div>

                <div style={{ marginBottom: "20px" }}>

    <input
        type="text"
        placeholder="Search Project"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
    />

    <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
    >
        <option value="">All Status</option>
        <option value="Active">Active</option>
        <option value="Completed">Completed</option>
        <option value="On Hold">On Hold</option>
    </select>

    <button onClick={searchProjects}>
        Search
    </button>

</div>

                <table>

                    <thead>

                        <tr>

                            <th>ID</th>

                            <th>Name</th>

                            <th>Description</th>

                            <th>Action</th>

                        </tr>

                    </thead>

                    <tbody>

                        {projects.map((project) => (

                            <tr key={project.id}>

                                <td>{project.id}</td>

                                <td>{project.name}</td>

                                <td>{project.description}</td>

                                <td>

                                    <button
                                        onClick={() =>
                                            deleteProject(project.id)
                                        }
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

export default Projects;