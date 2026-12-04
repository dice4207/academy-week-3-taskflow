// Task shape: { id: string, title: string, status: 'todo' | 'done' }.
export function addTask(tasks, title, id) {
  const trimmedTitle = typeof title === 'string' ? title.trim() : '';
  if (!trimmedTitle || trimmedTitle.length > 120 || typeof id !== 'string' || !id.trim()) {
    return tasks;
  }
  if (tasks.some(task => task.id === id)) return tasks;

  return [...tasks, { id, title: trimmedTitle, status: 'todo' }];
}

export function filterByStatus(tasks, status) {
  return status === 'all' ? tasks : tasks.filter(task => task.status === status);
}

export function completeTask(tasks, id) {
  const index = tasks.findIndex(task => task.id === id);
  if (index === -1 || tasks[index].status === 'done') return tasks;

  return tasks.map((task, position) => position === index ? { ...task, status: 'done' } : task);
}

export function getStats(tasks) {
  const done = tasks.filter(task => task.status === 'done').length;
  return { total: tasks.length, todo: tasks.length - done, done };
}
