# 🧪 GraphQL Queries & Mutations

## 🔹 Queries

### ✔ Get All Tasks

````graphql
query {
  tasks {
    id
    title
    description
    duration
    completed
  }
}
query {
  task(id: "1") {
    id
    title
    description
  }
}
query {
  users {
    id
    username
  }
}
query {
  user(id: "1") {
    id
    username
  }
}
🔹 Mutations
✔ Add Task
mutation {
  addTask(
    title: "AI Project",
    description: "GraphQL Lab",
    completed: false,
    duration: 3
  ) {
    id
    title
    duration
  }
}
 Complete Task
mutation {
  completeTask(id: "1") {
    id
    completed
  }
}
 Change Description
mutation {
  changeDescription(id: "1", description: "Updated description") {
    id
    description
  }
}
Delete Task
mutation {
  deleteTask(id: "1")
}
Add User
mutation {
  addUser(username: "Hadil") {
    id
    username
  }
}
---

# ✅ AFTER THAT

Run:

```bash
git add README.md
git commit -m "Add GraphQL queries"
git push
````
