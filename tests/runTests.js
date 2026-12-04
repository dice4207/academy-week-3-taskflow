import test from 'node:test';
import assert from 'node:assert/strict';
import { sampleTasks } from '../src/sampleData.js';
import { addTask, filterByStatus, completeTask, getStats } from '../src/taskManager.js';

const snapshot = structuredClone(sampleTasks);
const cases = [
  ['add trims a title and appends a todo', () => {
    const added = addTask(sampleTasks, '  Deploy app  ', 'new');
    assert.equal(added.length, 11);
    assert.deepEqual(added.at(-1), { id: 'new', title: 'Deploy app', status: 'todo' });
  }],
  ['add rejects blank or long titles and duplicate or empty IDs', () => {
    for (const [title, id] of [[' ', 'new'], ['x'.repeat(121), 'new'], ['Duplicate', 'task-1'], ['Missing ID', '']]) {
      assert.deepEqual(addTask(sampleTasks, title, id), snapshot);
    }
  }],
  ['filter returns all, open, and completed tasks', () => {
    assert.deepEqual(filterByStatus(sampleTasks, 'all'), snapshot);
    assert.equal(filterByStatus(sampleTasks, 'todo').length, 7);
    assert.equal(filterByStatus(sampleTasks, 'done').length, 3);
    assert.deepEqual(filterByStatus([], 'done'), []);
  }],
  ['complete updates only the matching task and tolerates an unknown ID', () => {
    assert.equal(completeTask(sampleTasks, 'task-3').find(task => task.id === 'task-3').status, 'done');
    assert.deepEqual(completeTask(sampleTasks, 'unknown'), snapshot);
  }],
  ['stats reports totals including an empty list', () => {
    assert.deepEqual(getStats(sampleTasks), { total: 10, todo: 7, done: 3 });
    assert.deepEqual(getStats([]), { total: 0, todo: 0, done: 0 });
  }],
  ['functions leave their input unchanged', () => assert.deepEqual(sampleTasks, snapshot)],
];
for (const [name, check] of cases) test(name, check);
