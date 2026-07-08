import { useEffect, useState } from "react";
import api from "../api/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "../styles/Members.css";

function Members() {

    const [members, setMembers] = useState([]);
    const [projects, setProjects] = useState([]);
    const [users, setUsers] = useState([]);

    const [form, setForm] = useState({
        project_id: "",
        user_id: "",
        role: "Developer" // Changed from Member
    });

    useEffect(() => {
        loadMembers();
        loadProjects();
        loadUsers();
    }, []);

    // Load Members
    const loadMembers = async () => {
        try {
            const res = await api.get("/project-members");
            setMembers(res.data);
        } catch (err) {
            console.log("Members Error:", err);
        }
    };

    // Load Projects
    const loadProjects = async () => {
        try {
            const res = await api.get("/projects");
            setProjects(res.data);
        } catch (err) {
            console.log("Projects Error:", err);
        }
    };

    // Load Users
    const loadUsers = async () => {
        try {
            const res = await api.get("/auth/users");
            setUsers(res.data);
        } catch (err) {
            console.log("Users Error:", err);
        }
    };

    // Add Member
    const addMember = async () => {

        if (!form.project_id || !form.user_id) {
            alert("Please select Project and User");
            return;
        }

        try {

            await api.post("/project-members", form);

            alert("Member Added Successfully");

            loadMembers();

            setForm({
                project_id: "",
                user_id: "",
                role: "Developer" // Changed from Member
            });

        } catch (err) {

            console.log(err.response?.data || err);

            alert("Unable to Add Member");

        }

    };

    // Delete Member
    const deleteMember = async (id) => {

        if (!window.confirm("Remove this member?")) return;

        try {

            await api.delete(`/project-members/${id}`);

            loadMembers();

        } catch (err) {

            console.log(err);

        }

    };

    return (

        <div className="dashboard-container">

            <Sidebar />

            <div className="dashboard-content">

                <Navbar />

                <h1>Team Members</h1>

                <div className="member-form">

                    {/* Project */}

                    <select
                        value={form.project_id}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                project_id: e.target.value
                            })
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

                    {/* User */}

                    <select
                        value={form.user_id}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                user_id: e.target.value
                            })
                        }
                    >
                        <option value="">Select User</option>

                        {users.map((user) => (
                            <option
                                key={user.id}
                                value={user.id}
                            >
                                {user.name}
                            </option>
                        ))}

                    </select>

                    {/* Role */}

                    <select
                        value={form.role}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                role: e.target.value
                            })
                        }
                    >
                        <option value="Admin">Admin</option>
                        <option value="Manager">Manager</option>
                        <option value="Developer">Developer</option>
                        <option value="Reviewer">Reviewer</option>
                    </select>

                    <button onClick={addMember}>
                        Add Member
                    </button>

                </div>

                <table>

                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Project</th>
                            <th>User</th>
                            <th>Role</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>

                        {members.length > 0 ? (

                            members.map((member) => (

                                <tr key={member.id}>
                                    <td>{member.id}</td>
                                    <td>{member.project_name}</td>
                                    <td>{member.user_name}</td>
                                    <td>{member.role}</td>
                                    <td>
                                        <button
                                            onClick={() =>
                                                deleteMember(member.id)
                                            }
                                        >
                                            Remove
                                        </button>
                                    </td>
                                </tr>

                            ))

                        ) : (

                            <tr>
                                <td colSpan="5" style={{ textAlign: "center" }}>
                                    No Members Found
                                </td>
                            </tr>

                        )}

                    </tbody>

                </table>

            </div>

        </div>

    );

}

export default Members;