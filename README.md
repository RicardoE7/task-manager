# Task Management App

A dynamic task management application built with HTML, CSS, and JavaScript. The app allows users to create tasks, track their progress, filter tasks by category or status, and save task data in the browser using local storage.

## Features

* Add tasks with a name, category, deadline, and initial status
* Update task statuses to **In Progress** or **Completed**
* Automatically mark unfinished tasks as **Overdue** when their deadline passes
* Filter tasks by category
* Filter tasks by status
* Delete tasks from the task list
* Save and restore tasks using local storage
* Responsive design for desktop and mobile devices
* Dynamic task count and empty-state display

## Technologies Used

* HTML5
* CSS3
* JavaScript
* DOM Manipulation
* JavaScript Arrays and Objects
* Local Storage

## How It Works

Each task is stored as a JavaScript object containing the following properties:

```javascript
{
  id: 1,
  name: "Complete assignment",
  category: "School",
  deadline: "2026-07-25",
  status: "In Progress"
}
```

The task objects are stored inside an array. Whenever a task is added, updated, or deleted, the array is saved to local storage.

When the application loads, saved tasks are retrieved from local storage and displayed automatically.

## Overdue Task Logic

The application compares each unfinished task’s deadline with the current date.

If the deadline has passed and the task is not completed, its status is automatically changed to **Overdue**.

Completed tasks remain completed even after their deadline has passed.

## Project Structure

```text
task-management-app/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## Getting Started

1. Clone the repository:

```bash
git clone https://github.com/your-username/task-management-app.git
```

2. Open the project folder:

```bash
cd task-management-app
```

3. Open `index.html` in your browser.

No installation or additional dependencies are required.

## Usage

1. Enter a task name.
2. Enter a category such as Work, School, or Personal.
3. Select a deadline.
4. Choose an initial status.
5. Click **Add Task**.
6. Use the status dropdown to update the task’s progress.
7. Use the filters to display tasks by category or status.
8. Click **Delete** to remove a task.

Tasks will remain saved after the browser is refreshed.

## Learning Objectives

This project demonstrates the ability to:

* Store and manage data using arrays and objects
* Add, update, filter, and remove array items
* Create and update HTML elements dynamically
* Handle form submissions and user interactions
* Use event listeners
* Compare and format dates
* Persist browser data with local storage
* Build a responsive user interface

## Future Improvements

Possible future additions include:

* Editing task names, categories, and deadlines
* Adding task priority levels
* Sorting tasks by deadline or status
* Adding a search feature
* Displaying task completion statistics
* Adding dark mode
* Supporting multiple task lists

## Author

Created as a JavaScript task management project focused on array manipulation, DOM interaction, date handling, filtering, and local storage.
