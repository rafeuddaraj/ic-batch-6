# TaskFlow: Lesson 22

The TaskFlow project at the end of **Lesson 22: Custom Hooks**, from the [IC MERN Stack Career Path: Batch 6](https://github.com/rafeuddaraj/ic-batch-6) repository.

This branch continues from [`lesson-21`](https://github.com/rafeuddaraj/ic-batch-6/tree/lesson-21). All the code here is the finished result of the class.

## Run it

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Production build (`dist/`) |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Check the code with ESLint |

Node.js 22.13 or newer is required (20.19 or newer also works). No new packages were added in this class. An internet connection is needed, because the data comes from an API.

## What changed since Lesson 21

To see every change in this class, compare the two branches:

```bash
git diff lesson-21 lesson-22
```

| File | Change |
|---|---|
| `src/hooks/useFetch.js` | **New.** Loads a URL and returns `data`, `status` and `error`. |
| `src/hooks/useLocalStorage.js` | **New.** Like `useState`, but the value is kept in `localStorage`. |
| `src/hooks/useOnlineStatus.js` | **New.** Tells whether the browser is online. |
| `src/hooks/useDebounce.js` | **New.** Returns a value only after it has stopped changing for a while. |
| `src/components/OfflineBanner.jsx` | **New.** Shows a message while you are offline. |
| `src/context/TasksContext.jsx` | The loading code is replaced by one `useFetch` call. |
| `src/context/ThemeContext.jsx` | The theme is now saved with `useLocalStorage`, so it survives a refresh. |
| `src/components/TaskDetails.jsx` | Loads and shows the name of the user assigned to the task. |
| `src/components/TaskApp.jsx` | Search waits 400 ms after you stop typing, and the offline banner was added. |

## The core ideas of this class

**1. The problem: the same code twice.**
The task list and the task details both need loading, success and error states around a `fetch`. Copying that code means fixing every mistake twice.

**2. A custom hook is your own function whose name starts with `use`.**
It can call other hooks.

```js
const { data, status, error } = useFetch(url);
```

When the `url` changes, the hook loads again, and its `ignore` flag makes sure an old reply does not replace the new one.

`useTasks()` and `useTheme()` from the context class were custom hooks too.

**3. Hooks share logic, not state.**
Every call gets its own state. `TasksProvider` and `TaskDetails` both use `useFetch`, but they do not see each other's `status`. To share a value, lift the state up or use context.

**4. Rules of hooks.**
Call hooks at the top level of a component or of another hook. Never call them inside a condition, a loop or a nested function.

**5. The other hooks.**

```js
// saved in localStorage
const [theme, setTheme] = useLocalStorage("taskflow-theme", "light");

// true or false
const isOnline = useOnlineStatus();

// updates 400 ms after the last keystroke
const debouncedSearchText = useDebounce(searchText, 400);
```

Each hook cleans up after itself: `useOnlineStatus` removes its event listeners, and `useDebounce` clears its timeout.

In this app the search filters tasks in the browser, so debouncing makes little visible difference. It matters when every keystroke would send a request to a server.

The class uses a few small examples (a user picker, a counter and a server search) to explain these ideas. They are deleted at the end of the class, so they are not part of this branch.

## What comes next

Everything still lives on a single page. The next class adds React Router, with separate pages and URLs.

## Project structure

```
src/
├── App.jsx
├── main.jsx
├── index.css
├── components/
│   ├── AddTaskForm.jsx
│   ├── FilterTabs.jsx
│   ├── OfflineBanner.jsx
│   ├── SearchBar.jsx
│   ├── TaskApp.jsx
│   ├── TaskDetails.jsx
│   ├── TaskItem.jsx
│   ├── TaskList.jsx
│   ├── TaskSummary.jsx
│   ├── TaskTimer.jsx
│   └── ThemeToggle.jsx
├── context/
│   ├── TasksContext.jsx
│   └── ThemeContext.jsx
├── hooks/
│   ├── useDebounce.js
│   ├── useFetch.js
│   ├── useLocalStorage.js
│   └── useOnlineStatus.js
├── state/tasksReducer.js
└── ui/            (prebuilt UI kit)
```

## Learn more

- [Reusing Logic with Custom Hooks](https://react.dev/learn/reusing-logic-with-custom-hooks)
- [Rules of Hooks](https://react.dev/reference/rules/rules-of-hooks)
- [`localStorage`](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- [`navigator.onLine`](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/onLine)
