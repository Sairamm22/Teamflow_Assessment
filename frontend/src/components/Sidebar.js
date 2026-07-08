import { Link } from "react-router-dom";
import "./Sidebar.css";

function Sidebar(){

return(

<div className="sidebar">

<h2>TeamFlow</h2>

<Link to="/dashboard">Dashboard</Link>

<Link to="/projects">Projects</Link>

<Link to="/tasks">Tasks</Link>

<Link to="/members">Members</Link>
<Link to="/profile">My Profile</Link>

<Link to="/analytics">Analytics</Link>

<Link to="/notifications">Notifications</Link>

<Link to="/rca">RCA</Link>
<Link to="/kanban">Kanban Board</Link>
</div>

)

}

export default Sidebar;