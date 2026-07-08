import {useEffect,useState} from "react";

import api from "../api/api";

import Navbar from "../components/Navbar";

import Sidebar from "../components/Sidebar";

import "../styles/Dashboard.css";

function Dashboard(){

const [summary,setSummary]=useState({});

const [activities,setActivities]=useState([]);

useEffect(()=>{

loadDashboard();

},[]);

const loadDashboard=async()=>{

try{

const summaryRes=await api.get("/analytics/summary");

const activityRes=await api.get("/analytics/recent-activities");

setSummary(summaryRes.data);

setActivities(activityRes.data);

}

catch(err){

console.log(err);

}

};

return(

<div className="dashboard-container">

<Sidebar/>

<div className="dashboard-content">

<Navbar/>

<h1>Dashboard</h1>

<div className="cards">

<div className="card">

<h2>{summary.totalProjects||0}</h2>

<p>Total Projects</p>

</div>

<div className="card">

<h2>{summary.totalTasks||0}</h2>

<p>Total Tasks</p>

</div>

<div className="card">

<h2>{summary.totalUsers||0}</h2>

<p>Total Users</p>

</div>

<div className="card">

<h2>{summary.totalMembers||0}</h2>

<p>Team Members</p>

</div>

</div>

<div className="activity-box">

<h2>Recent Activities</h2>

{

activities.map((item,index)=>(

<div key={index} className="activity-item">

<strong>{item.activity}</strong>

<br/>

{item.created_at}

</div>

))

}

</div>

</div>

</div>

)

}

export default Dashboard;