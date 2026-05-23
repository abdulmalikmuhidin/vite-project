import { useState, useEffect } from "react";
export default function DevFlowApp() {
 

  const initialTasks = [
    {
      id: 1,
      title: 'Build Landing Page',
      status: 'Completed',
      priority: 'High',
    },
    {
      id: 2,
      title: 'Fix Authentication UI',
      status: 'In Progress',
      priority: 'Medium',
    },
    {
      id: 3,
      title: 'Create Dashboard Charts',
      status: 'Pending',
      priority: 'Low',
    },
  ];

  const [tasks, setTasks] = useState(initialTasks);
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [search, setSearch] = useState('');
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.body.style.background = darkMode ? '#0f172a' : '#f1f5f9';
  }, [darkMode]);

  const addTask = () => {
    if (!title.trim()) return;

    const newTask = {
      id: Date.now(),
      title,
      status: 'Pending',
      priority,
    };

    setTasks([newTask, ...tasks]);
    setTitle('');
    setPriority('Medium');
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const changeStatus = (id) => {
    setTasks(
      tasks.map((task) => {
        if (task.id === id) {
          if (task.status === 'Pending') {
            return { ...task, status: 'In Progress' };
          }

          if (task.status === 'In Progress') {
            return { ...task, status: 'Completed' };
          }

          return { ...task, status: 'Pending' };
        }

        return task;
      })
    );
  };

  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase())
  );

  const completedTasks = tasks.filter(
    (task) => task.status === 'Completed'
  ).length;

  const progress = Math.round((completedTasks / tasks.length) * 100) || 0;

  return (
    <div
      className={`min-h-screen transition-all duration-300 ${
        darkMode
          ? 'bg-slate-900 text-white'
          : 'bg-slate-100 text-slate-900'
      }`}
    >
      <header
        className={`sticky top-0 z-10 backdrop-blur border-b ${
          darkMode
            ? 'bg-slate-900/80 border-slate-700'
            : 'bg-white/80 border-slate-200'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-black tracking-tight">
              DevFlow Dashboard
            </h1>
            <p
              className={`mt-1 text-sm ${
                darkMode ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              Modern React Frontend Project for Portfolio & GitHub
            </p>
          </div>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`px-5 py-3 rounded-2xl font-semibold transition-all shadow-lg hover:scale-105 ${
              darkMode
                ? 'bg-yellow-400 text-black'
                : 'bg-slate-900 text-white'
            }`}
          >
            {darkMode ? '☀ Light Mode' : '🌙 Dark Mode'}
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <section className="lg:col-span-2 space-y-6">
          <div
            className={`p-6 rounded-3xl shadow-xl border ${
              darkMode
                ? 'bg-slate-800 border-slate-700'
                : 'bg-white border-slate-200'
            }`}
          >
            <div className="flex flex-col md:flex-row gap-4">
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter a new task..."
                className={`flex-1 px-4 py-3 rounded-2xl border outline-none ${
                  darkMode
                    ? 'bg-slate-900 border-slate-700'
                    : 'bg-slate-50 border-slate-300'
                }`}
              />

              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className={`px-4 py-3 rounded-2xl border outline-none ${
                  darkMode
                    ? 'bg-slate-900 border-slate-700'
                    : 'bg-slate-50 border-slate-300'
                }`}
              >
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>

              <button
                onClick={addTask}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl font-bold shadow-lg transition-all hover:scale-105"
              >
                Add Task
              </button>
            </div>
          </div>

          <div
            className={`p-6 rounded-3xl shadow-xl border ${
              darkMode
                ? 'bg-slate-800 border-slate-700'
                : 'bg-white border-slate-200'
            }`}
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
              <h2 className="text-2xl font-bold">Project Tasks</h2>

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search tasks..."
                className={`px-4 py-3 rounded-2xl border outline-none ${
                  darkMode
                    ? 'bg-slate-900 border-slate-700'
                    : 'bg-slate-50 border-slate-300'
                }`}
              />
            </div>

            <div className="space-y-4">
              {filteredTasks.map((task) => (
                <div
                  key={task.id}
                  className={`p-5 rounded-2xl border flex flex-col md:flex-row md:items-center md:justify-between gap-4 transition-all hover:scale-[1.01] ${
                    darkMode
                      ? 'bg-slate-900 border-slate-700'
                      : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div>
                    <h3 className="text-lg font-bold">{task.title}</h3>

                    <div className="flex flex-wrap gap-3 mt-3">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          task.priority === 'High'
                            ? 'bg-red-500 text-white'
                            : task.priority === 'Medium'
                            ? 'bg-yellow-500 text-black'
                            : 'bg-green-500 text-white'
                        }`}
                      >
                        {task.priority}
                      </span>

                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          task.status === 'Completed'
                            ? 'bg-green-600 text-white'
                            : task.status === 'In Progress'
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-500 text-white'
                        }`}
                      >
                        {task.status}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => changeStatus(task.id)}
                      className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition-all"
                    >
                      Update Status
                    </button>

                    <button
                      onClick={() => deleteTask(task.id)}
                      className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold transition-all"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <aside className="space-y-6">
          <div
            className={`p-6 rounded-3xl shadow-xl border ${
              darkMode
                ? 'bg-slate-800 border-slate-700'
                : 'bg-white border-slate-200'
            }`}
          >
            <h2 className="text-2xl font-bold mb-4">Overview</h2>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span>Total Tasks</span>
                  <span className="font-bold">{tasks.length}</span>
                </div>

                <div className="h-3 rounded-full bg-slate-300 overflow-hidden">
                  <div
                    className="h-full bg-blue-600 rounded-full"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div
                  className={`p-4 rounded-2xl ${
                    darkMode ? 'bg-slate-900' : 'bg-slate-100'
                  }`}
                >
                  <p className="text-sm opacity-70">Completed</p>
                  <h3 className="text-3xl font-black mt-2">
                    {completedTasks}
                  </h3>
                </div>

                <div
                  className={`p-4 rounded-2xl ${
                    darkMode ? 'bg-slate-900' : 'bg-slate-100'
                  }`}
                >
                  <p className="text-sm opacity-70">Progress</p>
                  <h3 className="text-3xl font-black mt-2">{progress}%</h3>
                </div>
              </div>
            </div>
          </div>

          <div
            className={`p-6 rounded-3xl shadow-xl border ${
              darkMode
                ? 'bg-slate-800 border-slate-700'
                : 'bg-white border-slate-200'
            }`}
          >
            <h2 className="text-2xl font-bold mb-5">Frontend Skills Used</h2>

            <div className="flex flex-wrap gap-3">
              {[
                'React',
                'Hooks',
                'Tailwind CSS',
                'State Management',
                'Responsive Design',
                'Dark Mode',
                'CRUD Features',
                'Filtering',
                'Modern UI',
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 rounded-full bg-blue-600 text-white font-semibold text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div
            className={`p-6 rounded-3xl shadow-xl border ${
              darkMode
                ? 'bg-gradient-to-br from-blue-700 to-indigo-900 border-slate-700 text-white'
                : 'bg-gradient-to-br from-blue-500 to-indigo-700 border-slate-200 text-white'
            }`}
          >
            <h2 className="text-2xl font-bold">Portfolio Ready</h2>

            <p className="mt-3 leading-relaxed opacity-90">
              This project is designed to look professional on GitHub and
              demonstrate real frontend development skills for internships,
              competitions, and summer camps.
            </p>

            <button className="mt-5 bg-white text-black px-5 py-3 rounded-2xl font-bold hover:scale-105 transition-all">
              Deploy Project
            </button>
          </div>
        </aside>
      </main>
    </div>
  );
}
