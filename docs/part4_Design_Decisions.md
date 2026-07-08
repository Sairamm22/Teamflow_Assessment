# Part 4 - Design Decisions

## Introduction


## Design Decision 1 - Frontend Technology
I selected React for the frontend because it allows the application to be divided into reusable components.React provides a fast and responsive user interface, making it easier to build screens such as lohin, Dashboard, Projects, Tasks, Incidents, and Reports.

## Design Decision 2 - Backend Technology
I selected Node.js with Express for the backend because it efficiently handles users requests, communicates with the database, and provides REST APIs.Using JavaScript for both the frontend and backend also simplifies development.

## Design Decision 3 - Database
I selected MySQL because the application stores structured data with many relationaships between users, projects, tasks, incidents, and notifications. MySQL provides reliable relational database features using primary key and foreign keys.

## Design Decision 4 - REST API
I selected REST APIs because they provide a simple and standard method for communication between the frontend and backend using HTTP request such as GET, POST, PUT, and DELETE.

## Design Decision 5 - Architecture
I selected a Monolithic Architecture because all features belong to a single apllication. This architecture is easier to develop, test, debug, and deploy for a project of this size.

## Design Decision 6 - File Storage
Uploaded documents are stored separtely from the database. The database stores only file information such as the file name and location. This improves the database performance and simplifies file management.
