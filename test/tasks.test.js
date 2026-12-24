import test from 'node:test';
import assert from 'node:assert/strict';
import { addTask, completeTask } from '../src/tasks.js';

test('adds tasks with increasing ids', () => {
  const tasks = addTask(addTask([], 'one'), 'two');
  assert.deepEqual(tasks.map((t) => t.id), [1, 2]);
});

test('completes a task', () => {
  assert.equal(completeTask(addTask([], 'one'), 1)[0].done, true);
});
