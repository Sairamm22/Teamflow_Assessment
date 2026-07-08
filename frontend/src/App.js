import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Pages
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import Tasks from "./pages/Tasks";
import Members from "./pages/Members";
import Profile from "./pages/Profile";
import Kanban from "./pages/Kanban";
import Analytics from "./pages/Analytics";
import Notifications from "./pages/Notifications";
import RCA from "./pages/RCA";

function App() {

    return (

        <BrowserRouter>

            <Routes>

                {/* Authentication */}

                <Route
                    path="/"
                    element={<Login />}
                />

                <Route
                    path="/register"
                    element={<Register />}
                />

                {/* Dashboard */}

                <Route
                    path="/dashboard"
                    element={<Dashboard />}
                />

                {/* Projects */}

                <Route
                    path="/projects"
                    element={<Projects />}
                />

                {/* Tasks */}

                <Route
                    path="/tasks"
                    element={<Tasks />}
                />

                {/* Members */}

                <Route
                    path="/members"
                    element={<Members />}
                />

                {/* Profile */}

                <Route
                    path="/profile"
                    element={<Profile />}
                />

                {/* Analytics */}

                <Route
                    path="/analytics"
                    element={<Analytics />}
                />

                {/* Notifications */}

                <Route
                    path="/notifications"
                    element={<Notifications />}
                />

                {/* RCA */}

                <Route
                    path="/rca"
                    element={<RCA />}
                />

                {/* Kanban */}

                <Route
                    path="/kanban"
                    element={<Kanban />}
                />

            </Routes>

            <ToastContainer
                position="top-right"
                autoClose={3000}
                newestOnTop
                closeOnClick
                pauseOnHover
                draggable
                theme="colored"
            />

        </BrowserRouter>

    );

}

export default App;