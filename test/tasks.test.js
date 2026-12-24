import test from 'node:test';
import assert from 'node:assert/strict';
import { addTask, completeTask, removeTask } from '../src/tasks.js';

test('adds tasks with increasing ids', () => {
  const tasks = addTask(addTask([], 'one'), 'two');
  assert.deepEqual(tasks.map((t) => t.id), [1, 2]);
});

test('completes a task', () => {
  assert.equal(completeTask(addTask([], 'one'), 1)[0].done, true);
});

test('rejects an unknown id', () => {
  assert.throws(() => completeTask([], 99), /No task with id 99/);
});

test('removes a task', () => {
  assert.deepEqual(removeTask(addTask([], 'one'), 1), []);
});
