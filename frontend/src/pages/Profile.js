import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import api from "../api/api";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function Profile() {

    const [profile, setProfile] = useState({
        name: "",
        email: "",
        role: ""
    });

    const userId = localStorage.getItem("userId");

    useEffect(() => {

        if (userId) {
            loadProfile();
        } else {
            toast.error("User not logged in");
        }

    }, []);

    const loadProfile = async () => {

        try {

            const res = await api.get(`/auth/profile/${userId}`);

            setProfile(res.data);

        } catch (err) {

            console.log(err);

            toast.error("Unable to load profile");

        }

    };

    const updateProfile = async () => {

        try {

            await api.put(`/auth/profile/${userId}`, {
                name: profile.name,
                email: profile.email
            });

            toast.success("Profile Updated Successfully");

            loadProfile();

        } catch (err) {

            console.log(err);

            toast.error("Profile Update Failed");

        }

    };

    return (

        <div className="dashboard-container">

            <Sidebar />

            <div className="dashboard-content">

                <Navbar />

                <div
                    style={{
                        maxWidth: "500px",
                        margin: "30px auto",
                        padding: "25px",
                        border: "1px solid #ddd",
                        borderRadius: "10px",
                        boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
                    }}
                >

                    <h2 style={{ textAlign: "center" }}>
                        My Profile
                    </h2>

                    <label>Name</label>

                    <input
                        type="text"
                        value={profile.name}
                        onChange={(e) =>
                            setProfile({
                                ...profile,
                                name: e.target.value
                            })
                        }
                        style={{
                            width: "100%",
                            padding: "10px",
                            marginBottom: "15px"
                        }}
                    />

                    <label>Email</label>

                    <input
                        type="email"
                        value={profile.email}
                        onChange={(e) =>
                            setProfile({
                                ...profile,
                                email: e.target.value
                            })
                        }
                        style={{
                            width: "100%",
                            padding: "10px",
                            marginBottom: "15px"
                        }}
                    />

                    <label>Role</label>

                    <input
                        type="text"
                        value={profile.role}
                        disabled
                        style={{
                            width: "100%",
                            padding: "10px",
                            marginBottom: "20px",
                            background: "#f5f5f5"
                        }}
                    />

                    <button
                        onClick={updateProfile}
                        style={{
                            width: "100%",
                            padding: "12px",
                            background: "#1976d2",
                            color: "#fff",
                            border: "none",
                            borderRadius: "5px",
                            cursor: "pointer"
                        }}
                    >
                        Update Profile
                    </button>

                </div>

            </div>

        </div>

    );

}

export default Profile;