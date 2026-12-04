import assert from 'node:assert/strict';
import test from 'node:test';
import { completeTask } from '../src/taskManager.js';
import './runTests.js';

test('completing a task works with frozen inputs and is safe to repeat', () => {
  const original = Object.freeze({ id: 'first', title: 'Write test', status: 'todo' });
  const untouched = Object.freeze({ id: 'second', title: 'Review test', status: 'todo' });
  const tasks = Object.freeze([original, untouched]);

  const updated = completeTask(tasks, original.id);
  assert.notEqual(updated, tasks);
  assert.equal(updated[0].status, 'done');
  assert.equal(original.status, 'todo');
  assert.equal(updated[1], untouched);
  assert.equal(completeTask(updated, original.id), updated);
});
