// Task shape: { id: string, title: string, status: 'todo' | 'done' }.
export function addTask(tasks, title, id) {
  // TODO: Validate inputs and return an array with the new task appended.
  return tasks;
}
export function filterByStatus(tasks, status) {
  // TODO: Support all, todo, and done.
  return tasks;
}
export function completeTask(tasks, id) {
  // TODO: Return a new array with the matched task completed.
  return tasks;
}
export function getStats(tasks) {
  // TODO: Return { total, todo, done }.
  return { total: tasks.length, todo: 0, done: 0 };
}
