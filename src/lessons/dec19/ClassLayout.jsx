import { Link, NavLink, Outlet, useLocation } from "react-router";

const classPath = `/class/19-dec`;

// Four main blocks take 110 minutes, with 10 minutes for recap and questions.
// Each object describes one lesson in the class navigation.
const lessons = [
  {
    path: `state`,
    label: "States and Events",
    minutes: 20,
    topics: `useState, objects and arrays, conditionals, lists and keys`,
    source: `StateLesson.jsx`,
  },
  {
    path: `forms`,
    label: "Forms",
    minutes: 25,
    topics: `controlled inputs, form state, validation, submit handling`,
    source: `FormLesson.jsx`,
  },
  {
    path: `effects`,
    label: "Effects",
    minutes: 10,
    topics: `useEffect, dependency arrays, side effects, cleanup`,
    source: `EffectLesson.jsx`,
  },
  {
    path: `fetch`,
    label: "Fetching Data",
    minutes: 15,
    topics: `Fetch API, async and await, loading states, error handling`,
    source: `FetchLesson.jsx`,
  },
  {
    path: `axios`,
    label: "Axios",
    minutes: 10,
    topics: `Axios requests, request configuration, loading states, error handling`,
    source: `AxiosLesson.jsx`,
  },
  {
    path: `routing`,
    label: "Routing",
    minutes: 30,
    topics: `React Router, Link, useNavigate, shared layouts and nested routes`,
    source: `RoutingLesson.jsx`,
  },
  {
    path: `recap`,
    label: "Recap and questions",
    minutes: 10,
    topics: `Review the lesson concepts and check understanding`,
  },
];

// NavLink renders a navigation link and provides its active state.
function navClass({ isActive }) {
  return isActive
    ? "block rounded-lg bg-primary px-3 py-2 font-semibold text-white"
    : "block rounded-lg px-3 py-2 font-medium text-copy hover:bg-control";
}

const ClassLayout = () => {
  // useLocation gives us the current URL so we can identify the active lesson.
  const location = useLocation();

  // Find the current lesson and its neighbours in the teaching order.
  const currentIndex = lessons.findIndex(
    (lesson) =>
      `${classPath}/${lesson.path}` === location.pathname.replace(/\/$/, ""),
  );
  const currentLesson = lessons[currentIndex];
  const previousLesson = lessons[currentIndex - 1];
  const nextLesson = lessons[currentIndex + 1];
  return (
    <main className="min-h-dvh bg-canvas p-4 sm:p-8">
      <div className="mx-auto max-w-6xl space-y-5">
        <header className="rounded-xl bg-white p-5">
          <p className="mb-1 text-sm font-semibold text-primary-hover">
            19 December · 2-hour class
          </p>
          <h1>Completing React</h1>
        </header>

        <div className="grid gap-5 lg:grid-cols-[240px_minmax(0,1fr)]">
          <nav
            aria-label="Class lessons"
            className="self-start rounded-xl bg-white p-3 lg:sticky lg:top-5"
          >
            <NavLink to={classPath} end className={navClass}>
              Class plan
            </NavLink>
            <ol className="mt-2 grid gap-1 sm:grid-cols-2 lg:grid-cols-1">
              {lessons.map((lesson, index) => (
                <li key={lesson.path}>
                  <NavLink
                    to={`${classPath}/${lesson.path}`}
                    className={navClass}
                  >
                    <span className="block">
                      {index + 1}. {lesson.label}
                    </span>
                    <span className="block text-xs">
                      {lesson.minutes} minutes
                    </span>
                  </NavLink>
                </li>
              ))}
            </ol>
          </nav>

          <div className="min-w-0 space-y-5">
            {currentLesson && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-white px-4 py-3 text-sm">
                <span className="font-medium">
                  Lesson {currentIndex + 1} of {lessons.length} ·{" "}
                  {currentLesson.minutes} minutes
                </span>
                {currentLesson.source && (
                  <span className="text-copy">
                    Lesson file: <code>{currentLesson.source}</code>
                  </span>
                )}
              </div>
            )}

            {/* Outlet report to app.jsx the child route that matches the current URL. app will now be able to know the order by which it should render the cluster of components coming from the layout file 
                The class navigation remains available on every lesson. */}
            <Outlet />

            {currentLesson && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white p-4">
                <Link
                  to={
                    previousLesson
                      ? `${classPath}/${previousLesson.path}`
                      : classPath
                  }
                  className="text-sm font-medium text-primary-hover"
                >
                  ← {previousLesson ? previousLesson.label : "Class plan"}
                </Link>
                <Link
                  to={
                    nextLesson ? `${classPath}/${nextLesson.path}` : classPath
                  }
                  className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-hover"
                >
                  {nextLesson ? nextLesson.label : "Back to class plan"} →
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default ClassLayout;

// The index route shows the schedule at /class/19-dec.
export function ClassHome() {
  return (
    <section className="space-y-4 rounded-xl bg-white p-5">
      <h2 className="text-2xl">Today's class plan</h2>
      <p>
        Follow these lessons in order. Effects, Fetch and Axios share the
        35-minute Hooks and API integration block.
      </p>

      <ol className="space-y-2">
        {lessons.map((lesson, index) => (
          <li key={lesson.path}>
            <Link
              to={`${classPath}/${lesson.path}`}
              className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-line p-3 hover:bg-control"
            >
              <span>
                <span className="block font-semibold text-ink">
                  {index + 1}. {lesson.label}
                </span>
                <span className="block text-sm">{lesson.topics}</span>
              </span>
              <span className="shrink-0 font-semibold text-primary-hover">
                {lesson.minutes} min →
              </span>
            </Link>
          </li>
        ))}
      </ol>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-semibold">Total: 120 minutes</span>
        <Link
          to={`${classPath}/state`}
          className="rounded-lg bg-primary px-4 py-3 font-semibold text-white hover:bg-primary-hover"
        >
          Start class →
        </Link>
      </div>
    </section>
  );
}

export function ClassRecap() {
  return (
    <section className="space-y-4 rounded-xl bg-white p-5">
      <h2 className="text-2xl">Recap and questions</h2>
      <p>
        Use the final 10 minutes to ask students to explain what happens in each
        exercise.
      </p>
      <ul className="list-disc space-y-2 pl-5">
        <li>Why does updating state with its setter cause the UI to change?</li>
        <li>How do controlled inputs keep an input and state in sync?</li>
        <li>
          When does an effect run with an empty dependency array or with a
          changing dependency?
        </li>
        <li>How do Fetch and Axios turn an HTTP response into a React list?</li>
        <li>
          When would you use Link or useNavigate? Where does a nested route
          render?
        </li>
      </ul>
      <Link
        to={classPath}
        className="inline-block font-semibold text-primary-hover underline"
      >
        Return to the class plan
      </Link>
    </section>
  );
}
