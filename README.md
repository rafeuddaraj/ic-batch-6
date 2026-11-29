# TaskFlow: Lesson 21

The TaskFlow project at the end of **Lesson 21: Effects and API Calls**, from the [IC MERN Stack Career Path: Batch 6](https://github.com/rafeuddaraj/ic-batch-6) repository.

This branch continues from [`lesson-20`](https://github.com/rafeuddaraj/ic-batch-6/tree/lesson-20). All the code here is the finished result of the class.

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

Node.js 22.13 or newer is required (20.19 or newer also works). No new packages were added in this class. An internet connection is needed, because the task list now comes from an API.

## What changed since Lesson 20

To see every change in this class, compare the two branches:

```bash
git diff lesson-20 lesson-21
```

| File | Change |
|---|---|
| `src/context/TasksContext.jsx` | `TasksProvider` loads the tasks from an API with loading and error states. A new `TasksStore` inside it runs `useReducer` once the data has arrived. |
| `src/App.jsx` | `TasksProvider` moved inside `Page`, so the page layout stays visible while the tasks are loading. |
| `src/components/AddTaskForm.jsx` | Sends the new task to the server with a `POST` request. |
| `src/components/TaskApp.jsx` | Two Effects: the browser tab title shows the number of remaining tasks, and pressing `/` focuses the search box. |
| `src/components/SearchBar.jsx` | Accepts a `ref` prop and passes it to the input. |
| `src/components/TaskTimer.jsx` | A cleanup stops the interval when the timer leaves the screen. |
| `src/data/tasks.js` | **Removed.** The tasks now come from the API. |
| `src/utils/fakeSubmit.js` | **Removed.** Replaced by a real `fetch` request. |

## The API

The class uses [JSONPlaceholder](https://jsonplaceholder.typicode.com), a free practice API.

| Request | Used for |
|---|---|
| `GET https://jsonplaceholder.typicode.com/todos?_limit=10` | Load ten tasks |
| `POST https://jsonplaceholder.typicode.com/todos` | Send a new task |

It is a fake API: it replies as if the task was saved, but nothing is stored, so new tasks disappear after a refresh. It also returns the same `id` for every new task, so the app creates its own id with `Date.now()`.

## The core ideas of this class

**1. An Effect keeps a component in sync with something outside React.**
The browser tab title, keyboard events, timers and the network are all outside React.

```jsx
useEffect(() => {
  document.title = `TaskFlow (${remainingCount})`;
}, [remainingCount]);
```

**2. The three forms of the dependency array.**

| Written as | When the Effect runs |
|---|---|
| No array | After every render |
| `[]` | When the component first appears |
| `[remainingCount]` | When it first appears, and whenever `remainingCount` changes |

Every prop or state value that the Effect uses belongs in the array. If ESLint warns about a missing dependency, fix the code instead of ignoring the warning.

**3. Setup and cleanup.**
Whatever the setup starts, the cleanup stops. React runs the cleanup before the Effect runs again, and when the component leaves the screen.

```jsx
useEffect(() => {
  window.addEventListener("keydown", handleKeyDown);
  return () => window.removeEventListener("keydown", handleKeyDown);
}, []);
```

In development, `StrictMode` mounts every component, removes it and mounts it again on purpose, so seeing an Effect run twice is normal. It helps you find a missing cleanup. This does not happen in production.

**4. Fetching data.**

- Calling `fetch` directly while rendering creates an infinite loop: new data changes the state, the component renders again, and it fetches again.
- Fetch inside `useEffect` instead. The Effect callback cannot be `async`, so declare an `async` function inside it and call it.
- Handle three states: `loading`, `error` and `success`.
- `fetch` does not throw for a 404 or 500 reply. Check `response.ok` yourself.
- Use an `ignore` flag in the cleanup, so that an old, slow response cannot overwrite a newer one. The request is still sent; its result is just not used.
- The API calls the field `completed`, while the app uses `done`. The data is converted once, where it enters the app.

**5. You might not need an Effect.**

| Task | Where it belongs |
|---|---|
| Filtering or counting the task list | Calculate it while rendering |
| Clearing the form after submitting | In the event handler |
| Updating one state because another changed | Calculate it while rendering instead of chaining Effects |

Calculations go in rendering, event work goes in event handlers, and Effects are for syncing with outside systems.

The class uses a few temporary experiments (such as `console.log` Effects and a deliberately wrong URL) to explain these ideas. They are not part of this branch's code.

## What comes next

The next class is about custom hooks: moving repeated logic, such as loading data, into hooks of your own.

## Project structure

```
src/
├── App.jsx
├── main.jsx
├── index.css
├── components/
│   ├── AddTaskForm.jsx
│   ├── FilterTabs.jsx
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
├── state/tasksReducer.js
└── ui/            (prebuilt UI kit)
```

## Learn more

- [Synchronizing with Effects](https://react.dev/learn/synchronizing-with-effects)
- [You Might Not Need an Effect](https://react.dev/learn/you-might-not-need-an-effect)
- [Lifecycle of Reactive Effects](https://react.dev/learn/lifecycle-of-reactive-effects)
- [`useEffect`](https://react.dev/reference/react/useEffect)
- [Using the Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)
