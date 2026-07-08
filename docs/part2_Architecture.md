# part 2 - System Architecture

## System Overview
The TeamFlow system is a web application used to manage projects, tasks, incidents, notifications, reviews, and reports.

## Architecture Explanation

### Frontend
The frontend is developed using React. It provides the screens that users interact with, such as Login, Dashboard, Projects, Tasks, Incidents, Notifications, and Reports. It sends user requests to the backend and displays the responses.

### Backend
The backend is developed using Node.js and Express. It recevies requests from the frontend, checks the business rules, communicates with the database, and sends the results back to the frontend.

### Database
The system uses MySQL to store application data such as users, projects, tasks, incidents, notifications, and reviews. The database keeps the data organized and allows it to be retrieved whenever needed.

### File Storage
File storage is used to store uploaded documents and attachments. The database stores only information about the the file, while the the actual file is stored separately