let tasks = [
  {
    id: '1',
    title: 'Frontend',
    description: 'React UI',
    completed: false,
    duration: 5,
  },
];

let users = [
  { id: '1', username: 'hadil' }
];

const taskResolver = {
  Query: {
    task: (_, { id }) => tasks.find(task => task.id === id),
    tasks: () => tasks,
    user: (_, { id }) => users.find(u => u.id === id),
    users: () => users,
  },

  Mutation: {
    addTask: (_, { title, description, completed, duration }) => {
      const task = {
        id: String(tasks.length + 1),
        title,
        description,
        completed,
        duration,
      };
      tasks.push(task);
      return task;
    },

    completeTask: (_, { id }) => {
      const task = tasks.find(t => t.id === id);
      if (task) task.completed = true;
      return task;
    },

    changeDescription: (_, { id, description }) => {
      const task = tasks.find(t => t.id === id);
      if (task) {
        task.description = description;
        return task;
      }
      return null;
    },

    deleteTask: (_, { id }) => {
      const index = tasks.findIndex(t => t.id === id);
      if (index !== -1) {
        tasks.splice(index, 1);
        return "Task deleted";
      }
      return "Task not found";
    },

    addUser: (_, { username }) => {
      const user = {
        id: String(users.length + 1),
        username,
      };
      users.push(user);
      return user;
    },
  },
};

module.exports = taskResolver;