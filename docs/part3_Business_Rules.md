## Introduction

## Task Assignment Rules
1. Every task must belong to one project.
2. Every task must be assigned to one user.
3. A user can be assigned multiple tasks.
4. A task cannot be assigned without selecting a project.

## Task Dependency Rules
1. A task may depend on another task.
2. A dependent task cannot start until the previous task is completed.
3. The system should display blocked tasks until dependencies are finished.

## Project Rules
1. Every project must have one owner.
2. A project can contain multiple tasks.
3. A completed project cannot accept new tasks
4. Archived projects are read-only.

## Review Rules
1. Every completed task must be reviewed.
2. Only the assigned reviewer can approve or rejet the task.
3. A rejected task returns to "In Progress".

## Incident Rules
1. Every incident belong to one project.
2. Every incident has a severity level.
3. Incidents must be resolved before they can be closed.

## Notification Rules
1. Notify users when a task is assigned.
2. Notify reviewers when a task is ready for review.
3. Notify project owners when an incident is reported.
4. Notify users when task deadlines are near.

## Reporting Rules
1. Reports should include project progress.
2. Reports should show completed tasks.
3. Reports should show open incidents.
4. Reports should include overdue tasks.
