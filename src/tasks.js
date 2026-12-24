export function addTask(tasks, title, due = null) {
  const id = tasks.reduce((max, t) => Math.max(max, t.id), 0) + 1;
  return [...tasks, { id, title, due, done: false }];
}

export function completeTask(tasks, id) {
  const task = tasks.find((t) => t.id === id);
  if (!task) throw new Error(`No task with id ${id}`);
  task.done = true;
  return tasks;
}

export function removeTask(tasks, id) {
  return tasks.filter((t) => t.id !== id);
}
