// tasks.js: the tasks as plain data, and every change you can make to them. Nothing here touches the page,
// so check.mjs can test each function on its own; main.js draws the result.
//
// A task is an object: { id: 3, text: 'Push the landing page', done: false }. The board is an array of them,
// in the order they were added. No function here changes the array or the tasks it is given: each one
// returns a new array, and main.js swaps its old one for it: tasks = addTask(tasks, text).

export const MAX_LENGTH = 120;
export const FILTERS = ['all', 'active', 'done'];

// TODO 3: the words of a task, and adding one.
//   cleanText(text): the text with the spaces at both ends taken off, and every run of spaces inside made one
//     space: '  Buy   milk ' becomes 'Buy milk'. Throw an Error a person can read when nothing is left
//     ('Write a few words first.') or when it is longer than MAX_LENGTH
//     ('Keep it to 120 characters: this one has 131.').
//   addTask(tasks, text): a new array with one more task at the end: { id, text: cleanText(text), done: false }.
//     The id is one more than the largest id so far, or 1 on an empty board.
export function cleanText(text) {
  const cleaned = String(text ?? '').trim().replace(/\s+/g, ' ');

  if (!cleaned) {
    throw new Error('Write a few words first.');
  }

  if (cleaned.length > MAX_LENGTH) {
    throw new Error(
      `Keep it to ${MAX_LENGTH} characters: this one has ${cleaned.length}.`
    );
  }

  return cleaned;
}

export function addTask(tasks, text) {
  const newId = tasks.reduce(
    (largest, task) => Math.max(largest, task.id),
    0
  ) + 1;

  const newTask = {
    id: newId,
    text: cleanText(text),
    done: false
  };

  return [...tasks, newTask];
}

// TODO 4: four more changes, each returning a new array.
//   toggleTask(tasks, id): the task with that id with done flipped; the others as they were.
//   editTask(tasks, id, text): that task with its text replaced by cleanText(text), so an empty edit throws.
//   removeTask(tasks, id): every task except that one.
//   clearDone(tasks): only the tasks that are not done.
// map() and filter() return new arrays. To change one task, copy it with the change: { ...task, done: true }.
export function toggleTask(tasks, id) {
  return tasks.map(task =>
    task.id === id ? { ...task, done: !task.done } : task
  );
}

export function editTask(tasks, id, text) {
  return tasks.map(task =>
    task.id === id ? { ...task, text: cleanText(text) } : task
  );
}

export function removeTask(tasks, id) {
  return tasks.filter(task => task.id !== id);
}

export function clearDone(tasks) {
  return tasks.filter(task => !task.done);
}

// TODO 5: what the page shows.
//   filterTasks(tasks, filter): 'all' gives every task, 'active' the ones not done, 'done' the done ones.
//     Anything else (a filter someone typed into the address, say) gives every task.
//   leftText(tasks): the line under the list. 'No tasks yet' on an empty board, 'All done' when every task is
//     done, '1 task left' for one task not done, '4 tasks left' for more.
export function filterTasks(tasks, filter) {
  if (filter === 'active') {
    return tasks.filter(task => !task.done);
  }

  if (filter === 'done') {
    return tasks.filter(task => task.done);
  }

  return [...tasks];
}

export function leftText(tasks) {
  if (tasks.length === 0) {
    return 'No tasks yet';
  }

  const remaining = tasks.filter(task => !task.done).length;

  if (remaining === 0) {
    return 'All done';
  }

  return `${remaining} task${remaining === 1 ? '' : 's'} left`;
}