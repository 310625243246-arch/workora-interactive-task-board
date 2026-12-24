// storage.js: keeping the tasks after a refresh. In the page, storage is the browser's localStorage; check.mjs
// passes a stand-in with the same two methods, so these functions can be tested without a browser.
//
// localStorage keeps text only, one value per key, for this site, in this browser. Every page on the same
// address shares it (all your GitHub Pages projects live on YOUR-NAME.github.io), so the key starts with
// the app's name.

export const STORAGE_KEY = 'day-board.tasks';

// TODO 6: two functions.
//   saveTasks(storage, tasks): store the array as JSON text: storage.setItem(STORAGE_KEY, JSON.stringify(tasks)).
//     Return true. setItem throws when the browser refuses (storage full, or turned off): catch that and
//     return false, so the page can say the change was not saved.
//   loadTasks(storage): the tasks stored under STORAGE_KEY, or [] when nothing is stored yet (getItem gives
//     null). Stored text can be anything, an old version or a hand edit, so never trust it. Give []
//     when getItem throws, when the text is not valid JSON (JSON.parse throws) or when it is not an array, and
//     keep only the entries that look like tasks: an id that is a whole number, a text that is a string with
//     words in it, and a done that is true or false.
export function saveTasks(storage, tasks) {
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    return true;
  } catch (error) {
    return false;
  }
}

export function loadTasks(storage) {
  try {
    const savedText = storage.getItem(STORAGE_KEY);

    if (savedText === null) {
      return [];
    }

    const savedTasks = JSON.parse(savedText);

    if (!Array.isArray(savedTasks)) {
      return [];
    }

    return savedTasks.filter(task =>
      task &&
      Number.isInteger(task.id) &&
      task.id >= 0 &&
      typeof task.text === 'string' &&
      task.text.trim().length > 0 &&
      typeof task.done === 'boolean'
    );
  } catch (error) {
    return [];
  }
}
